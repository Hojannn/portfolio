import certificates from '../data/certificates.js'
import SectionHeader from './SectionHeader.jsx'

export default function Certificates() {
  const total = String(certificates.length).padStart(2, '0')

  return (
    <section id="certificates" className="bg-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-[88px] lg:gap-20 lg:px-20 lg:py-[140px]">
        <SectionHeader index="05" label="Certificates" bold="Proof of" italic="learning." meta={`${total} total`} />

        <ol className="border-b border-line">
          {certificates.map((c, i) => {
            const n = String(i + 1).padStart(2, '0')
            const verify = (
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 font-mono text-[12px] font-medium whitespace-nowrap text-fg hover:underline lg:text-[14px]"
              >
                Verify ↗
              </a>
            )

            return (
              <li key={c.name} className="border-t border-line py-5 lg:py-8">
                {/* Mobile: stacked */}
                <div className="flex flex-col gap-2 lg:hidden">
                  <div className="flex justify-between font-mono text-[12px] text-muted">
                    <span>{n}</span>
                    {verify}
                  </div>
                  <h3 className="font-display text-[22px] font-medium tracking-[-0.015em] text-fg">{c.name}</h3>
                  <p className="font-mono text-[12px] text-muted">
                    {c.issuer} · {c.date}
                  </p>
                </div>

                {/* Desktop: one row */}
                <div className="hidden items-center gap-8 lg:flex">
                  <span className="w-16 font-mono text-[14px] text-muted">{n}</span>
                  <h3 className="flex-1 font-display text-[30px] font-medium tracking-[-0.015em] text-fg">
                    {c.name}
                  </h3>
                  <span className="w-[260px] font-sans text-[16px] text-muted">{c.issuer}</span>
                  <span className="w-[110px] font-mono text-[14px] text-muted">{c.date}</span>
                  {verify}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
