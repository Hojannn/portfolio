import site from '../data/site.js'

function Items({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center gap-5 pr-5 lg:gap-10 lg:pr-10" aria-hidden={hidden || undefined}>
      {site.marquee.map((item) => (
        <li key={item.text} className="flex items-center gap-5 lg:gap-10">
          <span className={item.italic ? 'font-serif italic' : 'font-display font-bold'}>{item.text}</span>
          <span className="font-display font-bold">*</span>
        </li>
      ))}
    </ul>
  )
}

export default function Marquee() {
  return (
    <div className="overflow-hidden bg-fg py-[18px] text-bg lg:py-[26px]">
      <div className="animate-marquee flex w-max text-[clamp(30px,3.33vw,48px)] leading-normal tracking-[-0.02em] whitespace-nowrap">
        <Items />
        <Items hidden />
      </div>
    </div>
  )
}
