export default function ProjectCard({ title, description, tags = [], image, github, live }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      {image ? (
        <img src={image} alt={`${title} screenshot`} className="aspect-video w-full object-cover" />
      ) : (
        <div className="flex aspect-video items-center justify-center bg-slate-100 text-sm text-slate-400 dark:bg-slate-800">
          No screenshot yet
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <li
              key={t}
              className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
            >
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-4 text-sm font-medium">
          {github && (
            <a href={github} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline dark:text-indigo-400">
              Code
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline dark:text-indigo-400">
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
