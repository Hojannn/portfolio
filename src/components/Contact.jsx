const contacts = [
  { label: 'Email', href: 'mailto:you@example.com', text: 'you@example.com' },
  { label: 'GitHub', href: 'https://github.com/', text: 'github.com/your-username' },
  { label: 'LinkedIn', href: 'https://linkedin.com/', text: 'linkedin.com/in/your-name' },
]

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-slate-50 py-20 dark:bg-slate-900/50">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">Contact</h2>
        <p className="mb-8 max-w-xl text-slate-600 dark:text-slate-400">
          Open to internships and collaborations. The fastest way to reach me is email.
        </p>
        <ul className="space-y-3">
          {contacts.map((c) => (
            <li key={c.label} className="flex flex-wrap gap-x-3">
              <span className="w-20 font-semibold text-slate-900 dark:text-white">{c.label}</span>
              <a
                href={c.href}
                target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                className="break-all text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {c.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
