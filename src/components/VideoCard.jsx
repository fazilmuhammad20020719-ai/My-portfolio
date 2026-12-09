export default function VideoCard({ video, large = false }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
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
      </div>
      {!large && (
        <div className="flex min-h-16 flex-1 items-center px-3.5 py-3 text-[15px] font-semibold leading-snug">
          {video.title}
        </div>
      )}
    </a>
  )
}
