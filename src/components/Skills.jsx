import SectionHeader from './SectionHeader.jsx'

const skillGroups = [
  { name: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'SQL'] },
  {
    name: 'Frameworks & Libraries',
    short: 'Frameworks',
    items: ['React', 'Next.js', 'Node.js', 'Express', 'Flask', 'Tailwind CSS'],
  },
  {
    name: 'Tools & Platforms',
    short: 'Tools',
    items: ['Git', 'GitHub', 'Docker', 'Linux', 'Figma', 'VS Code', 'PostgreSQL', 'MongoDB'],
  },
]

export default function Skills() {
  return (
    <section id="stack" className="bg-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-[88px] lg:gap-20 lg:px-20 lg:py-[140px]">
        <SectionHeader index="03" label="Tech stack" bold="Tools I" italic="build with." meta="Always learning" />

        <div>
          {skillGroups.map((g) => (
            <div
              key={g.name}
              className="flex flex-col gap-4 border-t border-line py-5 lg:flex-row lg:gap-16 lg:py-9"
            >
              <h3 className="shrink-0 font-mono text-[12px] text-muted lg:w-[316px] lg:text-[14px]">
                {g.short ? (
                  <>
                    <span className="lg:hidden">{g.short}</span>
                    <span className="hidden lg:inline">{g.name}</span>
                  </>
                ) : (
                  g.name
                )}
              </h3>
              <ul className="flex flex-1 flex-wrap gap-2 lg:gap-3">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-subtle px-4 py-[10px] font-mono text-[13px] font-medium text-fg lg:px-5 lg:py-3 lg:text-[15px]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
