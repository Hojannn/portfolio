const skillGroups = [
  { name: 'Languages', items: ['Python', 'JavaScript', 'HTML', 'CSS'] },
  { name: 'Frameworks', items: ['React', 'Tailwind CSS'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-slate-50 py-20 dark:bg-slate-900/50">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Skills</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.name}>
              <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">{g.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-white px-3 py-1 text-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700"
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
