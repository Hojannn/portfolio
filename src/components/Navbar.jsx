import { useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'
import site from '../data/site.js'
import statusDot from '../assets/figma/status-dot.svg'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-50 mx-auto max-w-[1440px] px-6 pt-5 lg:px-20 lg:pt-8">
      <nav className="flex items-center justify-between lg:border-b lg:border-line lg:pb-6">
        <a
          href="#top"
          className="font-display text-[22px] font-bold tracking-[-0.03em] text-fg lg:text-[26px]"
        >
          {site.initials}
        </a>

        <ul className="hidden gap-10 font-mono text-[14px] text-muted lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-fg">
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
            className="cursor-pointer font-mono text-[13px] text-fg lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="absolute inset-x-6 top-full mt-2 border border-line bg-bg font-mono text-[14px] lg:hidden"
        >
          {links.map((l) => (
            <li key={l.href} className="border-b border-line last:border-b-0">
              <a href={l.href} onClick={() => setOpen(false)} className="block px-4 py-3 text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
