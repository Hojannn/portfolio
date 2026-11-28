import site from '../data/site.js'
import photoHead from '../assets/figma/photo-head.svg'
import photoBody from '../assets/figma/photo-body.svg'

// To use your photo: put it in src/assets/images/ and
// import photo from '../assets/images/me.jpg'
// then replace the placeholder shapes inside the photo box with
// <img src={photo} alt={`${site.firstName} ${site.lastName}`} className="size-full object-cover grayscale" />

export default function Hero() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 pb-10 lg:px-20 lg:pb-14">
      <div className="flex flex-col gap-10 pt-10 lg:flex-row lg:items-end lg:gap-16 lg:pt-24 lg:pb-[88px]">
        <div className="flex flex-col gap-10 lg:flex-1 lg:gap-8">
          <div className="flex flex-col gap-1 lg:gap-8">
            <p className="font-mono text-[12px] text-muted lg:text-[14px]">(01) — Portfolio {site.year}</p>
            <h1 className="flex flex-col leading-[0.92] whitespace-nowrap text-fg">
              <span className="font-display text-[clamp(76px,12.8vw,184px)] font-bold tracking-[-0.06em] lg:-mb-7">
                {site.firstName}
              </span>
              <span className="font-serif text-[clamp(84px,14.2vw,204px)] tracking-[-0.03em] italic">
                {site.lastName}.
              </span>
            </h1>
          </div>
          <p className="font-sans text-[16px] leading-[1.5] text-muted lg:max-w-[560px] lg:text-[20px]">
            {site.tagline}
          </p>
        </div>

        <figure className="order-first flex flex-col gap-[14px] lg:order-none lg:w-[380px] lg:shrink-0">
          <div className="relative h-[400px] w-full overflow-hidden bg-ph lg:h-[480px]">
            <img
              src={photoHead}
              alt=""
              className="absolute top-[100px] left-1/2 size-[130px] -translate-x-1/2 lg:top-[120px] lg:size-[150px]"
            />
            <img
              src={photoBody}
              alt=""
              className="absolute top-[255px] left-1/2 size-[270px] -translate-x-1/2 lg:top-[300px] lg:size-[300px]"
            />
            <p className="absolute top-4 left-4 font-mono text-[11px] text-muted lg:top-5 lg:left-5 lg:text-[12px]">
              [ your photo · 4:5 ]
            </p>
          </div>
          <figcaption className="hidden justify-between font-mono text-[12px] text-muted lg:flex">
            <span>Fig. 01 — Me</span>
            <span>B/W only</span>
          </figcaption>
        </figure>
      </div>

      <dl className="mt-10 flex flex-col gap-[14px] border-t border-line pt-5 font-mono lg:mt-0 lg:flex-row lg:gap-0 lg:pt-6">
        {site.facts.map((f) => (
          <div key={f.label} className="flex justify-between text-[12px] lg:flex-1 lg:flex-col lg:gap-[6px]">
            <dt className="text-subtle">{f.label}</dt>
            <dd className="text-fg lg:text-[14px]">
              {f.short ? (
                <>
                  <span className="lg:hidden">{f.short}</span>
                  <span className="hidden lg:inline">{f.value}</span>
                </>
              ) : (
                f.value
              )}
            </dd>
          </div>
        ))}
        <div className="hidden flex-1 items-end justify-end lg:flex">
          <a href="#about" className="text-[14px] text-fg hover:underline">
            About me →
          </a>
        </div>
      </dl>
    </section>
  )
}
