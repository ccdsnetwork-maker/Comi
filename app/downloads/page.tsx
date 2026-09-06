
"use client"

import { useEffect, useState } from "react"
import { Download, FileAudio, Loader2 } from "lucide-react"
import { SiVlcmediaplayer } from "react-icons/si"

type MediaItem = {
  id: string
  url: string
  publicId?: string
  title?: string
  caption?: string
  uploadedBy?: string
  uploadedAt?: string
}

type AudioItem = {
  id: string
  title: string
  description?: string
  url: string
  publicId?: string
  uploadedBy?: string
  uploadedAt?: string
}

type Programme = {
  id: string
  title: string
  description?: string
  date: string
  time?: string
  venue?: string
  category?: string
  published?: boolean
  videos?: MediaItem[]
}

export default function DownloadsPage() {
  const [audio, setAudio] = useState<AudioItem[]>([])
  const [videos, setVideos] = useState<
    Array<MediaItem & { programme: Programme }>
  >([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function loadDownloads() {
      try {
        setLoading(true)
        setError("")

        const [audioResponse, programmesResponse] =
          await Promise.all([
            fetch("/api/audio"),
            fetch("/api/programmes"),
          ])

        const audioData = await audioResponse.json()
        const programmesData = await programmesResponse.json()

        if (!audioResponse.ok) {
          throw new Error(
            audioData.error || "Unable to load audio."
          )
        }

        if (!programmesResponse.ok) {
          throw new Error(
            programmesData.error ||
              "Unable to load programmes."
          )
        }

        setAudio(audioData.audio || [])

        const programmes: Programme[] =
          programmesData.programmes || []

        const programmeVideos = programmes
          .filter((programme) => programme.published !== false)
          .flatMap((programme) =>
            (programme.videos || []).map((video) => ({
              ...video,
              programme,
            }))
          )

        setVideos(programmeVideos)
      } catch (err) {
        console.error("Load downloads error:", err)

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load downloads."
        )
      } finally {
        setLoading(false)
      }
    }

    loadDownloads()
  }, [])

  return (
    <main className="min-h-screen bg-[#071B4D] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#071B4D] pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.12),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
              COMI MEDIA LIBRARY
            </p>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Downloads
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
              Access sermons, teachings, messages and
              programme media from Continental Outreach
              Ministries International.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-[1800px] px-3 py-12 sm:px-6 lg:px-8 lg:py-16">
        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center">
            <Loader2
              size={32}
              className="animate-spin text-[#D4AF37]"
            />
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-400/20 bg-red-500/10 p-8 text-center">
            <p className="font-semibold text-red-200">
              {error}
            </p>
          </div>
        ) : (
          <div className="space-y-14">
            {/* AUDIO */}
            <section>
              <div className="mb-6">
                <h2 className="text-2xl font-black sm:text-3xl">
                  Audio
                </h2>

                <p className="mt-2 text-sm text-white/50">
                  Download sermons, teachings and messages.
                </p>
              </div>

              {audio.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
                  <FileAudio
                    size={32}
                    className="mx-auto mb-3 text-white/30"
                  />

                  <p className="text-sm text-white/40">
                    No audio files available.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-10">
                  {audio.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[135px] flex-col items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] p-2 text-center transition hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:bg-white/[0.09] sm:min-h-[150px] sm:rounded-2xl sm:p-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] sm:h-12 sm:w-12">
                        <FileAudio size={23} />
                      </div>

                      <p className="mt-2 line-clamp-3 w-full break-words text-[11px] font-bold leading-4 text-white sm:text-xs sm:leading-5">
                        {item.title || "Audio Resource"}
                      </p>

                      <span className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-[#D4AF37] px-2 py-2 text-[10px] font-black text-[#071B4D] transition group-hover:bg-[#F0D477] sm:rounded-xl sm:text-xs">
                        <Download size={13} />
                        Download
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </section>

            {/* VIDEO */}
            <section>
              <div className="mb-6">
                <h2 className="text-2xl font-black sm:text-3xl">
                  Video
                </h2>

                <p className="mt-2 text-sm text-white/50">
                  Download programme videos and other ministry media.
                </p>
              </div>

              {videos.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
                  <SiVlcmediaplayer
                    size={34}
                    className="mx-auto mb-3 text-white/30"
                  />

                  <p className="text-sm text-white/40">
                    No video files available.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-10">
                  {videos.map((item) => (
                    <a
                      key={`${item.programme.id}-${item.id}`}
                      href={item.url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[135px] flex-col items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] p-2 text-center transition hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:bg-white/[0.09] sm:min-h-[150px] sm:rounded-2xl sm:p-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#60A5FA] sm:h-12 sm:w-12">
                        <SiVlcmediaplayer size={25} />
                      </div>

                      <p className="mt-2 line-clamp-3 w-full break-words text-[11px] font-bold leading-4 text-white sm:text-xs sm:leading-5">
                        {item.title ||
                          item.caption ||
                          item.programme.title ||
                          "Programme Video"}
                      </p>

                      <span className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-[#D4AF37] px-2 py-2 text-[10px] font-black text-[#071B4D] transition group-hover:bg-[#F0D477] sm:rounded-xl sm:text-xs">
                        <Download size={13} />
                        Download
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </section>
    </main>
  )
}
