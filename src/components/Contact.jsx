import site from '../data/site.js'
import { SectionLabel } from './SectionHeader.jsx'
import Footer from './Footer.jsx'

const pill =
  'flex-1 rounded-full border border-fg px-3 py-3 text-center font-mono text-[12px] font-medium press whitespace-nowrap lg:flex-none lg:px-6 lg:py-[14px] lg:text-[14px]'

export default function Contact() {
  // Links left empty in site.js are hidden
  const socials = [
    { label: 'GitHub ↗', href: site.github },
    { label: 'LinkedIn ↗', href: site.linkedin },
  ].filter((s) => s.href)

  return (
    <section className="bg-bg-alt">
      <div className="page-container flex flex-col gap-10 pt-(--section-y) pb-8 lg:gap-16 lg:pb-12">
        <SectionLabel index="07">Contact</SectionLabel>

        <h2 className="font-display text-[clamp(56px,10.4vw,150px)] leading-[0.92] font-bold tracking-[-0.06em] text-fg">
          Let's build something{' '}
          <span className="font-serif text-[clamp(62px,11.5vw,166px)] font-normal tracking-[-0.03em] italic">
            together.
          </span>
        </h2>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <a
            href={`mailto:${site.email}`}
            className="font-display text-[24px] font-medium tracking-[-0.02em] break-all text-fg underline underline-offset-[0.15em] lg:text-[40px]"
          >
            {site.email}
          </a>
          <div className="flex gap-2 lg:gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className={`${pill} text-fg hover:bg-fg hover:text-bg`}
              >
                {s.label}
              </a>
            ))}
            {site.resume && (
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className={`${pill} bg-fg text-bg hover:bg-transparent hover:text-fg`}
              >
                Résumé ↗
              </a>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </section>
  )
}
