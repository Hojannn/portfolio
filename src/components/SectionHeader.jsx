// Shared "(03) / Tech stack" label used at the top of each section
export function SectionLabel({ index, children }) {
  return (
    <div className="flex shrink-0 gap-2 font-mono text-[12px] lg:w-[316px] lg:flex-col lg:text-[14px]">
      <span className="text-muted">({index})</span>
      <span className="font-medium text-fg">{children}</span>
    </div>
  )
}

// Big title: a bold part followed by an italic serif part
export function DisplayTitle({ bold, italic }) {
  return (
    <h2 className="font-display text-[clamp(52px,6.67vw,96px)] leading-[0.95] font-bold tracking-[-0.05em] text-fg">
      {bold}{' '}
      <span className="font-serif text-[clamp(58px,7.5vw,108px)] font-normal tracking-[-0.02em] italic">
        {italic}
      </span>
    </h2>
  )
}

export default function SectionHeader({ index, label, bold, italic, meta }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-16">
      <SectionLabel index={index}>{label}</SectionLabel>
      <div className="flex-1">
        <DisplayTitle bold={bold} italic={italic} />
      </div>
      {meta && <p className="hidden shrink-0 font-mono text-[14px] text-muted lg:block">{meta}</p>}
    </div>
  )
}
