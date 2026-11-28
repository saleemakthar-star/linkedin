import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LINKEDIN_URL } from '../content'
import { IconClose, IconMenu, IconMoon, IconSun } from './Icons'

const links = [
  { href: `${import.meta.env.BASE_URL}#about`, label: 'About' },
  { href: `${import.meta.env.BASE_URL}#path`, label: 'Path' },
  { href: `${import.meta.env.BASE_URL}#outcomes`, label: 'Outcomes' },
  { href: `${import.meta.env.BASE_URL}#skills`, label: 'Skills' },
  { href: `${import.meta.env.BASE_URL}#credentials`, label: 'Credentials' },
]

function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('sam-theme', theme)
  }, [theme])
  return {
    theme,
    toggle: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
  }
}

export function SiteHeader() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <header className={`site-header ${open ? 'is-open' : ''}`}>
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <Link to="/" className="no-underline" onClick={() => setOpen(false)}>
          <span className="block font-serif text-lg leading-none tracking-tight text-ink">Saleem Akhtar</span>
          <span className="mt-1 block text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold">
            Program manager
          </span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} className="nav-link" href={link.href}>
              {link.label}
            </a>
          ))}
          <NavLink className="nav-link" to="/jobs">
            Open roles
          </NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-line px-3"
            onClick={toggle}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <IconSun /> : <IconMoon />}
          </button>
          <a className="btn btn-gold hidden sm:inline-flex" href={LINKEDIN_URL}>
            LinkedIn
          </a>
          <button
            type="button"
            className="btn btn-line px-3 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose /> : <IconMenu />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="wrap flex flex-col gap-3 pb-4 lg:hidden" aria-label="Mobile">
          {links.map((link) => (
            <a key={link.href} className="nav-link" href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <NavLink className="nav-link" to="/jobs" onClick={() => setOpen(false)}>
            Open roles
          </NavLink>
          <a className="btn btn-gold sm:hidden" href={LINKEDIN_URL}>
            LinkedIn
          </a>
        </nav>
      ) : null}
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0">Saleem Akhtar Mohammed · Frisco, Texas · Dallas–Fort Worth</p>
        <a className="font-semibold text-gold no-underline" href={LINKEDIN_URL}>
          linkedin.com/in/saleemakhtar-it
        </a>
      </div>
    </footer>
  )
}
