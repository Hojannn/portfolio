export default function Hero() {
  return (
    <section id="home" className="mx-auto flex min-h-[80vh] max-w-5xl flex-col justify-center px-4 py-20">
      <p className="mb-3 font-medium text-indigo-600 dark:text-indigo-400">Hi, I'm</p>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
        Your Name
      </h1>
      <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-400">
        A student developer who builds clean, practical software. Replace this line with a short intro.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          View projects
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          Download resume
        </a>
      </div>
    </section>
  )
}
