export default function ProjectCard({ index, title, year, description, tags = [], image, link }) {
  return (
    <article className="flex flex-col gap-[18px] lg:gap-6">
      {image ? (
        <img
          src={image}
          alt={`${title} screenshot`}
          className="aspect-[16/10] w-full border border-line object-cover lg:aspect-[620/400]"
        />
      ) : (
        <div className="flex aspect-[16/10] w-full items-center justify-center border border-line bg-ph font-mono text-[12px] text-muted lg:aspect-[620/400] lg:text-[13px]">
          [ project screenshot · 16:10 ]
        </div>
      )}

      <div className="flex items-center gap-4">
        <span className="font-mono text-[14px] text-muted">{String(index).padStart(2, '0')}</span>
        <h3 className="flex-1 font-display text-[26px] font-bold tracking-[-0.02em] text-fg lg:text-[34px]">
          {title}
        </h3>
        <span className="font-mono text-[14px] text-muted">{year}</span>
      </div>

      <p className="font-sans text-[15px] leading-[1.5] text-muted lg:text-[17px]">{description}</p>

      <div className="flex items-center justify-between gap-4 border-t border-fg pt-4 font-mono text-[12px] text-fg lg:text-[13px]">
        <span>{tags.join(' · ')}</span>
        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="shrink-0 font-medium hover:underline">
            View project ↗
          </a>
        )}
      </div>
    </article>
  )
}
