import { NextResponse } from "next/server"
import { FieldValue } from "firebase-admin/firestore"
import { db } from "@/lib/firebase-admin"
import {
  getGuestIdentity,
  setGuestCookie,
} from "@/lib/guest-identity"

type RouteContext = {
  params: Promise<{ id: string }>
}

function json(
  data: unknown,
  status = 200,
  token: string | null = null
) {
  const response = NextResponse.json(data, { status })
  return setGuestCookie(response, token) ?? response
}

async function getPublishedProgramme(id: string) {
  const ref = db.collection("programmes").doc(id)
  const snapshot = await ref.get()

  if (!snapshot.exists || snapshot.data()?.published !== true) {
    return null
  }

  return ref
}

export async function GET(
  _request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const identity = await getGuestIdentity()
    const programmeRef = await getPublishedProgramme(id)

    if (!programmeRef) {
      return json({ error: "Programme not found." }, 404, identity.token)
    }

    const likesRef = programmeRef.collection("likes")
    const commentsRef = programmeRef.collection("comments")

    const [programme, likeCount, commentCount, ownLike, comments] =
      await Promise.all([
        programmeRef.get(),
        likesRef.count().get(),
        commentsRef.count().get(),
        likesRef.doc(identity.visitorId).get(),
        commentsRef.orderBy("createdAt", "desc").limit(50).get(),
      ])

    const data = programme.data() || {}

    return json({
      success: true,
      liked: ownLike.exists,
      likeCount: Number(data.likeCount ?? likeCount.data().count),
      commentCount: Number(data.commentCount ?? commentCount.data().count),
      comments: comments.docs.map((doc) => {
        const item = doc.data()
        const timestamp = item.createdAt?.toDate?.()

        return {
          id: doc.id,
          name: item.name,
          text: item.text,
          createdAt: timestamp ? timestamp.toISOString() : null,
        }
      }),
    }, 200, identity.token)
  } catch (error) {
    console.error("Get programme engagement error:", error)
    return NextResponse.json(
      { error: "Unable to load programme engagement." },
      { status: 500 }
    )
  }
}

export async function POST(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const identity = await getGuestIdentity()
    const programmeRef = await getPublishedProgramme(id)

    if (!programmeRef) {
      return json({ error: "Programme not found." }, 404, identity.token)
    }

    let body: any

    try {
      body = await request.json()
    } catch {
      return json({ error: "Invalid request." }, 400, identity.token)
    }

    if (body.action === "like") {
      const likeRef = programmeRef
        .collection("likes")
        .doc(identity.visitorId)

      const result = await db.runTransaction(async (transaction) => {
        const [programmeSnapshot, likeSnapshot] = await Promise.all([
          transaction.get(programmeRef),
          transaction.get(likeRef),
        ])

        const current = Number(
          programmeSnapshot.data()?.likeCount ?? 0
        )

        if (likeSnapshot.exists) {
          transaction.delete(likeRef)
          transaction.update(programmeRef, {
            likeCount: Math.max(0, current - 1),
          })

          return {
            liked: false,
            likeCount: Math.max(0, current - 1),
          }
        }

        transaction.set(likeRef, {
          createdAt: FieldValue.serverTimestamp(),
        })

        transaction.update(programmeRef, {
          likeCount: current + 1,
        })

        return {
          liked: true,
          likeCount: current + 1,
        }
      })

      return json({ success: true, ...result }, 200, identity.token)
    }

    if (body.action === "comment") {
      const name = String(body.name || "")
        .replace(/[\u0000-\u001F\u007F]/g, " ")
        .trim()
        .slice(0, 40)

      const text = String(body.text || "")
        .replace(/\u0000/g, "")
        .trim()

      if (!name || name.length < 2) {
        return json(
          { error: "Enter a display name of at least 2 characters." },
          400,
          identity.token
        )
      }

      if (!text || text.length > 1000) {
        return json(
          { error: "Your comment must contain 1 to 1,000 characters." },
          400,
          identity.token
        )
      }

      const visitorRef = programmeRef
        .collection("visitors")
        .doc(identity.visitorId)

      const commentRef = programmeRef.collection("comments").doc()

      const result = await db.runTransaction(async (transaction) => {
        const visitorSnapshot = await transaction.get(visitorRef)
        const lastComment = visitorSnapshot.data()?.lastCommentAt
        const lastTime = lastComment?.toMillis?.() ?? 0

        if (lastTime && Date.now() - lastTime < 30000) {
          return { limited: true }
        }

        const programmeSnapshot = await transaction.get(programmeRef)
        const current = Number(
          programmeSnapshot.data()?.commentCount ?? 0
        )

        transaction.set(commentRef, {
          name,
          text,
          createdAt: FieldValue.serverTimestamp(),
        })

        transaction.set(visitorRef, {
          lastCommentAt: FieldValue.serverTimestamp(),
        }, { merge: true })

        transaction.update(programmeRef, {
          commentCount: current + 1,
        })

        return { limited: false }
      })

      if (result.limited) {
        return json(
          { error: "Please wait 30 seconds before commenting again." },
          429,
          identity.token
        )
      }

      return json({
        success: true,
        message: "Your comment has been submitted.",
        comment: {
          id: commentRef.id,
          name,
          text,
          createdAt: new Date().toISOString(),
        },
      }, 201, identity.token)
    }

    return json({ error: "Unsupported action." }, 400, identity.token)
  } catch (error) {
    console.error("Programme engagement error:", error)

    return NextResponse.json(
      { error: "Unable to process your request." },
      { status: 500 }
    )
  }
}
