import projects from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-20">
      <h2 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  )
}
