import site from '../data/site.js'

export default function Footer() {
  return (
    <footer className="flex justify-between border-t border-line pt-5 font-mono text-[11px] text-muted lg:pt-6 lg:text-[13px]">
      <span>
        © {new Date().getFullYear()} {site.firstName} {site.lastName}
      </span>
      <span className="hidden lg:inline">Designed in black &amp; white</span>
      <a href="#top" className="hover:text-fg">
        <span className="lg:hidden">Top ↑</span>
        <span className="hidden lg:inline">Back to top ↑</span>
      </a>
    </footer>
  )
}
