import { useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'
import site from '../data/site.js'
import statusDot from '../assets/figma/status-dot.svg'
import { routes } from '../hooks/useRoute.js'

// Links to hidden pages (empty data lists) are left out automatically.
const links = [
  { label: 'About', href: '#about' },
  { label: 'Log', href: '#log' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
].filter((l) => routes.includes(l.href.slice(1)))

export default function Navbar({ route }) {
  const [open, setOpen] = useState(false)
  const isActive = (href) => href === `#${route}`

  return (
    <header className="page-container relative z-50 pt-5 lg:pt-8">
      <nav className="flex items-center justify-between lg:border-b lg:border-line lg:pb-6">
        <a
          href="#"
          aria-label="Home"
          className="font-display text-[22px] font-bold tracking-[-0.03em] text-fg lg:text-[26px]"
        >
          {site.initials}
        </a>

        <ul className="hidden gap-10 font-mono text-[14px] text-muted lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`link-anim transition-colors hover:text-fg ${isActive(l.href) ? 'text-fg' : ''}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 lg:gap-6">
          <p className="hidden items-center gap-[10px] font-mono text-[14px] text-fg lg:flex">
            <img src={statusDot} alt="" width="8" height="8" />
            {site.status}
          </p>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="press cursor-pointer font-mono text-[13px] text-fg lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="animate-menu absolute inset-x-(--page-gutter) top-full mt-2 border border-line bg-bg font-mono text-[14px] lg:hidden"
        >
          {links.map((l) => (
            <li key={l.href} className="border-b border-line last:border-b-0">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`block px-4 py-3 transition-colors ${isActive(l.href) ? 'bg-fg text-bg' : 'text-fg'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
