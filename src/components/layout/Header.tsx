import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { navLinks } from '../../data/content'
import { Logo } from '../ui/Logo'
import { LinkButton } from '../ui/Button'
import { ThemeToggle } from './ThemeToggle'
import { IconClose, IconMenu } from '../ui/icons'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-colors duration-300',
        scrolled ? 'border-b border-slate-800 bg-slate-950/80 backdrop-blur-lg' : 'border-b border-transparent',
      )}
    >
      <nav className="ow-container flex h-16 items-center justify-between">
        <Link to="/" aria-label="On Way Tech, ir para o início">
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-slate-50' : 'text-slate-400 hover:text-slate-100',
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <LinkButton to="/contato" variant="gradient" size="sm">
            Conversar
          </LinkButton>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Abrir menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200"
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950/95 backdrop-blur-lg md:hidden">
          <div className="ow-container flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-3 text-base font-medium transition-colors',
                    isActive ? 'bg-slate-900 text-slate-50' : 'text-slate-300 hover:bg-slate-900',
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <LinkButton to="/contato" variant="gradient" fullWidth className="mt-2">
              Conversar com a gente
            </LinkButton>
          </div>
        </div>
      )}
    </header>
  )
}
