import { notes, formatDate } from './Log.jsx'

// Home-page strip under the marquee: newest log note + link to the Log page.
export default function LatestNote() {
  const latest = notes[0]
  if (!latest) return null

  return (
    <div className="page-container">
      <a
        href="#log"
        className="group flex flex-col gap-2 border-b border-line py-5 font-mono text-[12px] lg:flex-row lg:items-center lg:gap-8 lg:py-6 lg:text-[14px]"
      >
        <span className="shrink-0 text-subtle lg:w-[316px]">Latest note · {formatDate(latest.date)}</span>
        <span className="flex-1 font-display text-[20px] font-medium tracking-[-0.015em] text-fg lg:text-[24px]">
          {latest.title}
        </span>
        <span className="link-anim shrink-0 self-start text-fg lg:self-auto">See all notes →</span>
      </a>
    </div>
  )
}
