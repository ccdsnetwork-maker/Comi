"use client"

import { FormEvent, useEffect, useState } from "react"
import {
  Heart,
  MessageCircle,
  Share2,
  Send,
  Copy,
  Check,
  Loader2,
} from "lucide-react"

type CommentItem = {
  id: string
  name: string
  text: string
  createdAt: string | null
}

type Props = {
  programmeId: string
  title: string
  description?: string
  imageUrl?: string
}

export default function ProgrammeEngagement({
  programmeId,
  title,
  description,
  imageUrl,
}: Props) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [commentCount, setCommentCount] = useState(0)
  const [comments, setComments] = useState<CommentItem[]>([])
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(true)
  const [liking, setLiking] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)
  const [sharing, setSharing] = useState(false)

  const endpoint = `/api/programmes/${encodeURIComponent(programmeId)}/engagement`

  useEffect(() => {
    let active = true

    async function loadEngagement() {
      try {
        const response = await fetch(endpoint, {
          credentials: "same-origin",
          cache: "no-store",
        })
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Unable to load engagement.")
        }

        if (!active) return

        setLiked(data.liked === true)
        setLikeCount(Number(data.likeCount || 0))
        setCommentCount(Number(data.commentCount || 0))
        setComments(Array.isArray(data.comments) ? data.comments : [])
      } catch {
        if (active) {
          setMessage("Engagement information could not be loaded. Please refresh.")
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadEngagement()

    return () => {
      active = false
    }
  }, [endpoint])

  async function toggleLike() {
    if (liking) return

    setLiking(true)
    setMessage("")

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like" }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Unable to update like.")
      }

      setLiked(data.liked)
      setLikeCount(Number(data.likeCount || 0))
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to update like."
      )
    } finally {
      setLiking(false)
    }
  }

  async function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (submitting) return

    setSubmitting(true)
    setMessage("")

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "comment",
          name,
          text: comment,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit comment.")
      }

      setComments((previous) => [data.comment, ...previous])
      setCommentCount((previous) => previous + 1)
      setComment("")
      setMessage("Your comment has been posted.")
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to submit comment."
      )
    } finally {
      setSubmitting(false)
    }
  }

  function getShareUrl() {
    return `${window.location.origin}/programmes/${encodeURIComponent(programmeId)}`
  }

  function getShareText() {
    return `${title}${description ? `\n\n${description.slice(0, 500)}` : ""}`
  }

  function openShareWindow(url: string) {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  async function shareNative() {
    if (!navigator.share) {
      openShareWindow(
        `https://wa.me/?text=${encodeURIComponent(`${getShareText()}\n\n${getShareUrl()}`)}`
      )
      return
    }

    setSharing(true)

    try {
      let sharedMedia = false

      if (imageUrl && navigator.canShare && typeof File !== "undefined") {
        try {
          const imageResponse = await fetch(imageUrl)
          if (imageResponse.ok) {
            const blob = await imageResponse.blob()
            const extension = blob.type.includes("png") ? "png" : "jpg"
            const file = new File(
              [blob],
              `comi-programme.${extension}`,
              { type: blob.type || "image/jpeg" }
            )

            if (navigator.canShare({ files: [file] })) {
              await navigator.share({
                title,
                text: getShareText(),
                url: getShareUrl(),
                files: [file],
              })
              sharedMedia = true
            }
          }
        } catch (error) {
          if (error instanceof Error && error.name === "AbortError") {
            return
          }
        }
      }

      if (!sharedMedia) {
        await navigator.share({
          title,
          text: getShareText(),
          url: getShareUrl(),
        })
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        setMessage("Sharing was unavailable. Please choose another share option.")
      }
    } finally {
      setSharing(false)
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(getShareUrl())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setMessage("Unable to copy the link on this device.")
    }
  }

  const encodedUrl = typeof window !== "undefined"
    ? encodeURIComponent(getShareUrl())
    : ""

  const encodedText = encodeURIComponent(getShareText())

  return (
    <section className="bg-slate-50 px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
            Join the conversation
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#071B4D] sm:text-4xl">
            Engage with this programme
          </h2>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={toggleLike}
              disabled={loading || liking}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition disabled:opacity-50 ${
                liked
                  ? "bg-rose-50 text-rose-600"
                  : "bg-[#071B4D] text-white hover:bg-[#102b69]"
              }`}
            >
              {liking
                ? <Loader2 size={18} className="animate-spin" />
                : <Heart size={18} fill={liked ? "currentColor" : "none"} />
              }
              {liked ? "Liked" : "Like"}
              <span>({likeCount})</span>
            </button>

            <a
              href="#programme-comments"
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-6 py-3 font-semibold text-[#071B4D] hover:bg-slate-200"
            >
              <MessageCircle size={18} />
              Comments ({commentCount})
            </a>

            <button
              type="button"
              onClick={shareNative}
              disabled={sharing}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-[#071B4D] hover:bg-yellow-400 disabled:opacity-50"
            >
              {sharing
                ? <Loader2 size={18} className="animate-spin" />
                : <Share2 size={18} />
              }
              Share
            </button>
          </div>

          <div className="mt-7 border-t border-slate-100 pt-6">
            <h3 className="font-bold text-[#071B4D]">
              Share this programme
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openShareWindow(
                  `https://wa.me/?text=${encodeURIComponent(`${getShareText()}\n\n${getShareUrl()}`)}`
                )}
                className="rounded-full bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-100"
              >
                WhatsApp
              </button>

              <button
                type="button"
                onClick={() => openShareWindow(
                  `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
                )}
                className="rounded-full bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"
              >
                Facebook
              </button>

              <button
                type="button"
                onClick={() => openShareWindow(
                  `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`
                )}
                className="rounded-full bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-200"
              >
                X
              </button>

              <button
                type="button"
                onClick={() => openShareWindow(
                  `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`
                )}
                className="rounded-full bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-700 hover:bg-sky-100"
              >
                Telegram
              </button>

              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy link"}
              </button>
            </div>
          </div>

          {message && (
            <p className="mt-5 rounded-xl bg-slate-50 p-3 text-sm text-[#071B4D]" role="status">
              {message}
            </p>
          )}

          <div id="programme-comments" className="mt-10 border-t border-slate-100 pt-8">
            <h3 className="text-2xl font-bold text-[#071B4D]">
              Comments ({commentCount})
            </h3>

            <form onSubmit={submitComment} className="mt-6 space-y-4">
              <div>
                <label htmlFor="comment-name" className="mb-2 block text-sm font-semibold text-slate-700">
                  Your display name
                </label>
                <input
                  id="comment-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={40}
                  minLength={2}
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-yellow-100"
                />
              </div>

              <div>
                <label htmlFor="comment-text" className="mb-2 block text-sm font-semibold text-slate-700">
                  Write a comment
                </label>
                <textarea
                  id="comment-text"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  maxLength={1000}
                  required
                  rows={4}
                  placeholder="Share your thoughts about this programme..."
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-yellow-100"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {comment.length}/1000
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting || !name.trim() || !comment.trim()}
                className="inline-flex items-center gap-2 rounded-full bg-[#071B4D] px-6 py-3 font-semibold text-white transition hover:bg-[#102b69] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting
                  ? <Loader2 size={17} className="animate-spin" />
                  : <Send size={17} />
                }
                {submitting ? "Posting..." : "Post comment"}
              </button>
            </form>

            <div className="mt-10 space-y-4">
              {loading ? (
                <p className="text-sm text-slate-400">Loading comments...</p>
              ) : comments.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 p-6 text-center">
                  <MessageCircle className="mx-auto text-slate-300" size={28} />
                  <p className="mt-3 font-semibold text-[#071B4D]">
                    No comments yet
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Be the first to share your thoughts.
                  </p>
                </div>
              ) : (
                comments.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-100 bg-white p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-[#071B4D]">
                        {item.name}
                      </h4>
                      {item.createdAt && (
                        <time className="text-xs text-slate-400">
                          {new Date(item.createdAt).toLocaleString()}
                        </time>
                      )}
                    </div>
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
