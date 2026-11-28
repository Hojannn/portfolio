import site from '../data/site.js'
import { SectionLabel } from './SectionHeader.jsx'

export default function About() {
  const { about, stats } = site

  return (
    <section id="about" className="bg-bg-alt">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-[88px] lg:gap-24 lg:px-20 lg:py-[140px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <SectionLabel index="02">About me</SectionLabel>
          <div className="flex flex-1 flex-col gap-10 lg:gap-12">
            <p className="font-display text-[clamp(36px,3.6vw,52px)] leading-[1.12] font-medium tracking-[-0.025em] text-fg">
              {about.statement}{' '}
              <span className="font-serif text-[clamp(40px,4vw,58px)] font-normal tracking-[-0.02em] italic">
                {about.highlight}
              </span>
              .
            </p>
            <div className="flex flex-col gap-4 font-sans text-[16px] leading-[1.6] text-muted lg:flex-row lg:gap-12 lg:text-[18px]">
              {about.paragraphs.map((p) => (
                <p key={p} className="flex-1">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:gap-y-0">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-2 border-t border-fg pt-4 lg:pt-6">
              <dt className="font-mono text-[12px] text-muted lg:text-[13px]">
                {s.short ? (
                  <>
                    <span className="lg:hidden">{s.short}</span>
                    <span className="hidden lg:inline">{s.label}</span>
                  </>
                ) : (
                  s.label
                )}
              </dt>
              <dd className="font-display text-[clamp(48px,5.6vw,80px)] leading-none font-bold tracking-[-0.05em] text-fg">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
