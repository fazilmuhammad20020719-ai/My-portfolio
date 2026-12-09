import { useEffect, useRef, useState } from 'react'

// Ongoing (unpublished) videos play here, inside the site, with a faint
// repeating watermark over the picture, instead of opening the Drive page.
// This discourages screen recording and sharing; it can't stop it completely.

const EVENT = 'play-protected'

export function playProtected(video) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: video }))
}

const previewUrl = (url) => {
  const id = url.match(/\/file\/d\/([^/]+)/)?.[1]
  return id ? `https://drive.google.com/file/d/${id}/preview` : url
}

// One diagonal tile, repeated by CSS, so the watermark fits any screen size.
const TILE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='150'>` +
    `<text x='150' y='80' text-anchor='middle' transform='rotate(-22 150 75)' ` +
    `font-family='Archivo, Arial, sans-serif' font-size='12' font-weight='700' letter-spacing='3' ` +
    `fill='white' fill-opacity='0.13'>FAZIL PORTFOLIO · NOT PUBLISHED</text></svg>`,
)}")`

export default function ProtectedPlayer() {
  const [video, setVideo] = useState(null)
  const [expanded, setExpanded] = useState(false) // fallback full screen (iPhone)
  // On phones Drive's player only lays out its controls properly when it has the whole
  // screen, so phones always open in the full-screen layout.
  const [phone, setPhone] = useState(false)
  const frameRef = useRef(null)
  const full = expanded || phone

  const close = () => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    setExpanded(false)
    setVideo(null)
  }

  useEffect(() => {
    const open = (e) => {
      setPhone(window.matchMedia('(max-width: 639px)').matches)
      setVideo(e.detail)
    }
    window.addEventListener(EVENT, open)
    return () => window.removeEventListener(EVENT, open)
  }, [])

  useEffect(() => {
    if (!video) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (expanded && !phone) exitFullScreen()
      else close()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [video, expanded, phone])

  // Full screen keeps the watermark because the whole frame (video + overlay) goes full screen.
  // The frame fills the screen right away; the browser's own full screen is added where allowed.
  const goFullScreen = () => {
    setExpanded(true)
    const el = frameRef.current
    el?.requestFullscreen?.()
      .then(() => screen.orientation?.lock?.('landscape'))
      .catch(() => {})
  }

  const exitFullScreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    setExpanded(false)
  }

  // Leaving the browser's full screen (back gesture, Esc) also shrinks the player.
  useEffect(() => {
    const onChange = () => !document.fullscreenElement && setExpanded(false)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  if (!video) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm sm:p-6"
      onClick={close}
    >
      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-start justify-between gap-3 px-3 text-white sm:px-0">
          <div className="min-w-0">
            <p className="font-display text-lg font-extrabold leading-tight sm:text-xl">{video.title}</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-amber-400 sm:text-xs">
              Ongoing project · Not published
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={goFullScreen}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Full screen"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-white stroke-2" aria-hidden="true">
                <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={close}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20"
              aria-label="Close video"
            >
              ×
            </button>
          </div>
        </div>

        <div
          ref={frameRef}
          className={full ? 'fixed inset-0 z-[60] flex flex-col bg-black pb-[env(safe-area-inset-bottom)]' : 'w-full'}
        >
          {/* Full-screen top bar: kept outside the video so it never covers Drive's controls */}
          {full && (
            <div className="flex min-h-12 shrink-0 items-center gap-3 px-2 pt-[env(safe-area-inset-top)] text-white">
              <button
                type="button"
                onClick={phone ? close : exitFullScreen}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20"
                aria-label={phone ? 'Close video' : 'Exit full screen'}
              >
                ×
              </button>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold">{video.title}</p>
                <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-amber-400">
                  Ongoing project · Not published
                </p>
              </div>
              {phone && (
                <button
                  type="button"
                  onClick={goFullScreen}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                  aria-label="Full screen"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-white stroke-2" aria-hidden="true">
                    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                  </svg>
                </button>
              )}
            </div>
          )}

        <div
          className={`relative select-none overflow-hidden bg-black ${
            full ? 'min-h-0 flex-1' : 'aspect-video w-full rounded-xl'
          }`}
          onContextMenu={(e) => e.preventDefault()}
        >
          <iframe
            src={previewUrl(video.url)}
            title={video.title}
            allow="autoplay; encrypted-media"
            className="absolute inset-0 h-full w-full border-0"
          />

          {/* Faint repeating diagonal watermark across the whole picture */}
          <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: TILE, backgroundSize: '300px 150px' }} />

          {/* Covers Drive's "open in new window" button so the original file isn't one click away */}
          <div className="absolute right-0 top-0 h-14 w-20 sm:h-20 sm:w-32" aria-hidden="true" />
        </div>
        </div>
      </div>
    </div>
  )
}
