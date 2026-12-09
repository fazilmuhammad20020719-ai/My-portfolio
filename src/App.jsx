import { useMemo, useState } from 'react'
import { allVideos, featured, highlights, sections } from './data.js'
import VideoCard, { watchProps } from './components/VideoCard.jsx'
import ProtectedPlayer from './components/ProtectedPlayer.jsx'
import Contact from './components/Contact.jsx'

const wrap = 'mx-auto w-full max-w-[1240px] px-4 sm:px-[5vw]'

// Company sections come first under "Experience videos", the rest under "Projects".
const GROUPS = [
  { id: 'experience', title: 'Experience videos', ids: ['wayond', 'is6fx', 'fiverr', 'bybit', 'other'] },
  { id: 'projects', title: 'Projects', ids: ['app', 'ai', 'saas', 'crypto', 'nft'] },
]

export default function App() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const visible = useMemo(
    () =>
      sections
        .map((s) => ({ ...s, videos: s.videos.filter((v) => !q || v.title.toLowerCase().includes(q)) }))
        .filter((s) => s.videos.length > 0),
    [q],
  )

  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Top bar */}
      <nav className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className={`${wrap} flex items-center gap-5 py-3`}>
          <div className="mr-auto flex items-center gap-2 font-display text-[17px] font-extrabold">
            <span className="h-3 w-3 rounded-full bg-rec ring-4 ring-rec/25" />
            Fazil Portfolio
          </div>
          <a href="#saas-explainer" className="hidden text-sm text-zinc-500 hover:text-current sm:inline">SaaS explainer</a>
          <a href="#experience" className="hidden text-sm text-zinc-500 hover:text-current sm:inline">Experience videos</a>
          <a href="#projects" className="hidden text-sm text-zinc-500 hover:text-current sm:inline">Projects</a>
          <a href="#contact" className="inline-flex min-h-9 items-center rounded-full bg-rec px-4 text-sm font-semibold text-white hover:brightness-110">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <header className={`${wrap} pb-8 pt-10 sm:pt-14`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="max-w-[16ch] font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl">
              Motion Graphics &amp; Video Editing
            </h1>
            <p className="mt-4 max-w-[60ch] text-[17px] text-zinc-500 dark:text-zinc-400">
              App promos, SaaS explainers, AI short films, crypto and NFT campaigns. Click any video to watch it.
            </p>
          </div>
          <div>
            <b className="block font-display text-5xl font-extrabold leading-none sm:text-6xl">{allVideos.length}</b>
            <span className="text-sm text-zinc-500">videos</span>
          </div>
        </div>
      </header>

      {/* Featured SaaS explainer */}
      <section id="saas-explainer" className={`${wrap} scroll-mt-20 pb-10`}>
        <div className="grid items-center gap-6 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 p-4 md:grid-cols-[1.5fr_1fr] md:p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <VideoCard video={featured} large />
          <div className="md:pr-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">SaaS Explainer Animation</h2>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">Animated explainer video for a SaaS product.</p>
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-rec px-6 font-semibold text-white transition hover:brightness-110"
            >
              ▶ Watch video
            </a>
          </div>
        </div>

        {highlights.map((h) => (
        <div key={h.url} className="mt-4 grid items-center gap-6 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 p-4 md:grid-cols-[1.5fr_1fr] md:p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <VideoCard video={h} large />
          <div className="md:pr-4">
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{h.title}</h2>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">{h.blurb}</p>
            <a
              {...watchProps(h)}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-rec px-6 font-semibold text-white transition hover:brightness-110"
            >
              ▶ Watch video
            </a>
          </div>
        </div>
        ))}
      </section>

      {/* All videos */}
      <section id="work" className={`${wrap} scroll-mt-20 pb-14`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" aria-label="Jump to a section">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex min-h-10 items-center rounded-full border border-zinc-200 bg-zinc-100 px-3.5 text-sm font-medium hover:border-brand dark:border-zinc-800 dark:bg-zinc-900"
              >
                {s.title}
              </a>
            ))}
          </div>
          <input
            id="search"
            type="search"
            placeholder="Search videos"
            aria-label="Search videos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-11 w-full rounded-full border border-zinc-200 bg-transparent px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-rec sm:w-72 dark:border-zinc-800"
          />
        </div>

        {GROUPS.map((g) => {
          const list = visible.filter((s) => g.ids.includes(s.id))
          if (list.length === 0) return null
          return (
            <div key={g.id} id={g.id} className="scroll-mt-20">
              {list.map((s) => (
                <div key={s.id} id={s.id} className="mt-10 scroll-mt-20 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                  <h3 className="mb-5 flex flex-wrap items-baseline gap-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {s.title}
                    <span className="font-sans text-sm font-medium tracking-normal text-zinc-500">
                      {s.videos.length} {s.videos.length === 1 ? 'video' : 'videos'}
                    </span>
                  </h3>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-[18px]">
                    {s.videos.map((v, i) => <VideoCard key={s.id + i} video={v} />)}
                  </div>
                </div>
              ))}
            </div>
          )
        })}
        {visible.length === 0 && <p className="py-6 text-zinc-500">No video matches that search.</p>}
      </section>

      <Contact wrap={wrap} />
      <ProtectedPlayer />

      <footer className="border-t border-zinc-200 py-8 text-sm text-zinc-500 dark:border-zinc-800">
        <div className={wrap}>Each video opens in a new tab.</div>
      </footer>
    </div>
  )
}
