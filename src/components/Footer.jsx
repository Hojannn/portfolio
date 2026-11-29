import site from '../data/site.js'

export default function Footer() {
  return (
    <footer className="flex justify-between border-t border-line pt-5 font-mono text-[11px] text-muted lg:pt-6 lg:text-[13px]">
      <span>
        © {new Date().getFullYear()} {site.firstName} {site.lastName}
      </span>
      <span className="hidden lg:inline">Designed in black &amp; white</span>
      <a href="#" className="transition-colors hover:text-fg">
        <span className="lg:hidden">Home ↑</span>
        <span className="hidden lg:inline">Back to home ↑</span>
      </a>
    </footer>
  )
}
