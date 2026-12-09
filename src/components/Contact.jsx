// Contact details shown at the bottom of the page.
const PHONE_DISPLAY = '+94 75 767 7710'
const PHONE_DIGITS = '94757677710'

const rows = [
  { label: 'Experience', value: '3+ Years' },
  { label: 'Address', value: 'Sri Lanka' },
  { label: 'Mobile', value: PHONE_DISPLAY, href: `tel:+${PHONE_DIGITS}` },
  { label: 'WhatsApp', value: PHONE_DISPLAY, href: `https://wa.me/${PHONE_DIGITS}` },
  { label: 'Telegram', value: PHONE_DISPLAY, href: `https://t.me/+${PHONE_DIGITS}` },
  { label: 'Email', value: 'fazilmuhammad304@gmail.com', href: 'mailto:fazilmuhammad304@gmail.com' },
  { label: 'Email', value: 'fazilmuhammad20020719@gmail.com', href: 'mailto:fazilmuhammad20020719@gmail.com' },
  { label: 'LinkedIn', value: 'Fazil Muhammad' },
]

const quick = [
  { label: 'WhatsApp', href: `https://wa.me/${PHONE_DIGITS}`, cls: 'bg-[#25d366] text-black' },
  { label: 'Telegram', href: `https://t.me/+${PHONE_DIGITS}`, cls: 'bg-[#229ed9] text-white' },
  { label: 'Email', href: 'mailto:fazilmuhammad304@gmail.com', cls: 'bg-rec text-white' },
]

export default function Contact({ wrap }) {
  return (
    <section id="contact" className="scroll-mt-20 bg-zinc-950 py-14 text-white dark:bg-zinc-900">
      <div className={`${wrap} grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start`}>
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Contact</h2>
          <p className="mt-3 max-w-[40ch] text-zinc-400">
            Available for motion graphics and video editing work. Message on WhatsApp or Telegram, or send an email.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {quick.map((q) => (
              <a
                key={q.label}
                href={q.href}
                target={q.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center rounded-full px-5 font-semibold transition hover:brightness-110 ${q.cls}`}
              >
                {q.label}
              </a>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-[15px]">
          {rows.map((r, i) => (
            <div key={i} className="contents">
              <dt className="whitespace-nowrap font-semibold text-zinc-300">{r.label}</dt>
              <dd className="m-0 break-words text-zinc-100">
                {r.href ? (
                  <a
                    href={r.href}
                    target={r.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {r.value}
                  </a>
                ) : (
                  r.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
