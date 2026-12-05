import type { Metadata } from "next"
import { db } from "@/lib/firebase-admin"
import ProgrammePageClient from "@/components/programmes/ProgrammePageClient"

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://comiconnectsonline.com.ng"

type PageProps = {
  params: Promise<{ id: string }>
}

async function getProgramme(id: string) {
  const snapshot = await db.collection("programmes").doc(id).get()

  if (!snapshot.exists) return null

  const programme = snapshot.data()

  if (!programme || programme.published !== true) return null

  return programme
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params

  try {
    const programme = await getProgramme(id)

    if (!programme) {
      return {
        title: "Programme Not Found | COMI",
        description: "This programme is no longer available.",
        robots: { index: false, follow: false },
      }
    }

    const title = String(
      programme.title || "COMI Programme"
    )

    const description = String(
      programme.description ||
      "Discover this programme from Continental Outreach Ministries International."
    ).slice(0, 300)

    const rawImage =
      programme.coverImage ||
      (Array.isArray(programme.photos)
        ? programme.photos[0]?.url
        : null)

    const image = rawImage
      ? new URL(String(rawImage), SITE_URL).toString()
      : new URL("/images/comi.jpg", SITE_URL).toString()

    const canonical =
      `${SITE_URL.replace(/\/$/, "")}/programmes/${encodeURIComponent(id)}`

    return {
      metadataBase: new URL(SITE_URL),
      title: `${title} | COMI`,
      description,
      alternates: {
        canonical,
      },
      openGraph: {
        type: "article",
        url: canonical,
        siteName: "Continental Outreach Ministries International",
        title,
        description,
        images: [
          {
            url: image,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
    }
  } catch (error) {
    console.error("Programme metadata error:", error)

    return {
      title: "COMI Programme",
      description: "Continental Outreach Ministries International",
    }
  }
}

export default async function ProgrammePage({ params }: PageProps) {
  const { id } = await params

  return <ProgrammePageClient programmeId={id} />
}
