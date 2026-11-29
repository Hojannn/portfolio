import projects from '../data/projects.js'
import site from '../data/site.js'
import ProjectCard from './ProjectCard.jsx'
import SectionHeader from './SectionHeader.jsx'

export default function Projects() {
  const years = projects.map((p) => p.year)
  const range = `${Math.min(...years)} — ${Math.max(...years)}`

  return (
    <section className="bg-bg-alt">
      <div className="page-container section-y flex flex-col gap-14 lg:gap-20">
        <SectionHeader index="04" label="Selected projects" bold="Things I've" italic="built." meta={range} />

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-24">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} index={i + 1} {...p} />
          ))}
        </div>

        <div className="flex justify-center border-t border-fg pt-8">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[14px] font-medium text-fg hover:underline lg:text-[15px]"
          >
            See all projects on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  )
}
