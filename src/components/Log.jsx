import log from '../data/log.js'
import SectionHeader from './SectionHeader.jsx'

// Newest first. ISO dates ("2026-12-01") sort correctly as strings.
export const notes = [...log].sort((a, b) => b.date.localeCompare(a.date))

// "2026-12-01" -> "01 DEC 2026"
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
}

export default function Log() {
  const total = String(notes.length).padStart(2, '0')

  return (
    <section className="bg-bg">
      <div className="page-container section-y flex flex-col gap-10 lg:gap-20">
        <SectionHeader index="03" label="Learning log" bold="Things I'm" italic="figuring out." meta={`${total} notes`} />

        <ol className="border-b border-line">
          {notes.map((n) => (
            <li
              key={n.date + n.title}
              className="flex flex-col gap-2 border-t border-line py-5 lg:flex-row lg:gap-8 lg:py-8"
            >
              <time dateTime={n.date} className="shrink-0 font-mono text-[12px] text-muted lg:w-[316px] lg:pt-2 lg:text-[14px]">
                {formatDate(n.date)}
              </time>
              <div className="flex flex-1 flex-col gap-2 lg:gap-3">
                <h3 className="font-display text-[22px] font-medium tracking-[-0.015em] text-fg lg:text-[30px]">
                  {n.title}
                </h3>
                {n.body && (
                  <p className="font-sans text-[16px] leading-[1.6] text-muted lg:max-w-[720px] lg:text-[18px]">
                    {n.body}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
