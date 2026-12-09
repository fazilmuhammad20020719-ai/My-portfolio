import { playProtected } from './ProtectedPlayer.jsx'

// Ongoing videos open in the watermarked in-page player instead of Drive.
export const watchProps = (video) =>
  video.ongoing
    ? { href: '#', onClick: (e) => { e.preventDefault(); playProtected(video) } }
    : { href: video.url, target: '_blank', rel: 'noopener noreferrer' }

export default function VideoCard({ video, large = false }) {
  return (
    <a
      {...watchProps(video)}
      aria-label={`Watch ${video.title}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 transition hover:-translate-y-1 hover:border-brand focus-visible:outline-2 focus-visible:outline-rec dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-brand to-violet-950">
        {video.thumb && (
          <img
            src={video.thumb}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full bg-black object-cover transition duration-300 group-hover:scale-105"
          />
        )}
        <span
          className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/45 transition group-hover:scale-110 group-hover:bg-rec ${large ? 'h-16 w-16' : 'h-12 w-12'}`}
        >
          <svg viewBox="0 0 24 24" className={`ml-1 fill-white ${large ? 'h-7 w-7' : 'h-5 w-5'}`} aria-hidden="true">
            <path d="M6 4l14 8-14 8z" />
          </svg>
        </span>
        {video.ongoing && (
          <span className="pointer-events-none absolute left-2 top-2 flex items-center gap-1.5 rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-black shadow">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black" />
            Ongoing · Not published
          </span>
        )}
        {/* Watermark */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-2 right-2 flex select-none items-center gap-1 rounded-md bg-black/45 font-display font-bold tracking-tight text-white/85 backdrop-blur-sm ${large ? 'px-2.5 py-1 text-sm' : 'px-2 py-0.5 text-[11px]'}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-rec" />
          Fazil Portfolio
        </span>
      </div>
      {!large && (
        <div className="flex min-h-16 flex-1 items-center px-3.5 py-3 text-[15px] font-semibold leading-snug">
          {video.title}
        </div>
      )}
    </a>
  )
}
