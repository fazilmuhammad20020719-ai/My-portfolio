import { useEffect, useState } from 'react'

// Ongoing (unpublished) videos play here, inside the site, with a large
// watermark over the picture, instead of opening the Drive page directly.
// This discourages screen recording and sharing; it can't stop it completely.

const EVENT = 'play-protected'

export function playProtected(video) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: video }))
}

const previewUrl = (url) => {
  const id = url.match(/\/file\/d\/([^/]+)/)?.[1]
  return id ? `https://drive.google.com/file/d/${id}/preview` : url
}

const MARK = 'FAZIL PORTFOLIO · NOT PUBLISHED'

export default function ProtectedPlayer() {
  const [video, setVideo] = useState(null)

  useEffect(() => {
    const open = (e) => setVideo(e.detail)
    window.addEventListener(EVENT, open)
    return () => window.removeEventListener(EVENT, open)
  }, [])

  useEffect(() => {
    if (!video) return
    const onKey = (e) => e.key === 'Escape' && setVideo(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [video])

  if (!video) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={() => setVideo(null)}
    >
      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-3 text-white">
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-extrabold sm:text-xl">{video.title}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-400">
              Ongoing project · Not published · Preview only
            </p>
          </div>
          <button
            type="button"
            onClick={() => setVideo(null)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20"
            aria-label="Close video"
          >
            ×
          </button>
        </div>

        <div
          className="relative aspect-video select-none overflow-hidden rounded-xl bg-black"
          onContextMenu={(e) => e.preventDefault()}
        >
          <iframe
            src={previewUrl(video.url)}
            title={video.title}
            allow="autoplay; encrypted-media"
            className="absolute inset-0 h-full w-full border-0"
          />

          {/* Repeating diagonal watermark across the whole picture */}
          <div className="pointer-events-none absolute -inset-1/2 flex -rotate-[24deg] flex-col justify-center gap-28 opacity-[0.07]">
            {Array.from({ length: 7 }).map((_, row) => (
              <div
                key={row}
                className="whitespace-nowrap font-display text-xs font-bold uppercase tracking-[0.3em] text-white"
                style={{ marginLeft: `${(row % 2) * -120}px` }}
              >
                {Array.from({ length: 12 }).map(() => MARK).join('      ')}
              </div>
            ))}
          </div>

          {/* Covers Drive's "open in new window" button so the original file isn't one click away */}
          <div className="absolute right-0 top-0 h-20 w-32" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
