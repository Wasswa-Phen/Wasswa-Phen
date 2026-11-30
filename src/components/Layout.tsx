import { type ReactNode, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Arrow, SocialIcon } from '@/components/Icons'
import { ROUTES, SITE } from '@/data/portfolio'

const PRIMARY_NAV = ROUTES.filter((route) => route.path !== '/start-project')

function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center border border-white/25 bg-[#061b45]/90 text-white backdrop-blur-md transition hover:border-[#4f7eff] hover:bg-[#4f7eff]"
    >
      <span aria-hidden="true" className="text-base leading-none">
        ↑
      </span>
    </button>
  )
}

export function SiteHeader({ overlayHero = false }: { overlayHero?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <header
      className={
        overlayHero
          ? 'relative z-30 text-white'
          : 'sticky top-0 z-30 border-b border-white/10 bg-[#061b45]/95 text-white backdrop-blur-md'
      }
      aria-label="Primary navigation"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 md:px-10 lg:px-16">
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-[-0.05em] text-white"
          aria-label="PHENY home"
        >
          {SITE.brand}
          <span className="text-[#4f7eff]">.</span>
        </Link>

        <nav className="hidden items-center gap-9 text-[11px] font-semibold uppercase tracking-[0.18em] md:flex">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'is-active text-white' : 'text-white/75 hover:text-white'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/start-project"
          className={({ isActive }) =>
            `hidden items-center gap-3 border px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] transition md:flex ${
              isActive
                ? 'border-[#4f7eff] bg-[#4f7eff] text-white'
                : 'border-white/30 text-white hover:bg-white hover:text-[#061b45]'
            }`
          }
        >
          Start a project <Arrow diagonal />
        </NavLink>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center border border-white/25 text-white md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? (
            <span aria-hidden="true" className="text-lg leading-none">
              ✕
            </span>
          ) : (
            <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
              <span className="h-px w-full bg-white" />
              <span className="h-px w-full bg-white" />
            </span>
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-5 top-20 z-50 flex max-h-[calc(100dvh-6.5rem)] flex-col overflow-y-auto border border-white/15 bg-[#0a2354] p-6 text-white shadow-2xl md:hidden"
        >
          <nav className="flex flex-col text-sm uppercase tracking-[0.16em]" aria-label="Mobile links">
            {PRIMARY_NAV.map((item, idx) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-white/10 py-4 transition ${
                    isActive ? 'text-[#8da9fa]' : 'text-white/90 hover:text-white'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/40">
                  0{idx + 1}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/start-project"
              onClick={() => setMenuOpen(false)}
              className="button-primary w-full justify-between"
            >
              <span>Start a project</span>
              <Arrow diagonal />
            </Link>

            <div className="grid grid-cols-2 gap-2 pt-2 text-[10px] font-bold uppercase tracking-[0.16em]">
              <a
                href={SITE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-white/15 py-3 text-white/85 transition hover:border-white/40 hover:text-white"
              >
                <SocialIcon name="whatsapp" className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${SITE.contact.email}`}
                className="flex items-center justify-center gap-2 border border-white/15 py-3 text-white/85 transition hover:border-white/40 hover:text-white"
              >
                <SocialIcon name="email" className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              {SITE.contact.socials
                .filter((s) => s.id !== 'email' && s.id !== 'whatsapp')
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/75 transition hover:border-[#4f7eff] hover:text-white"
                  >
                    <SocialIcon name={social.id} className="h-4 w-4" />
                  </a>
                ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-[#041535] px-5 py-12 text-white md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link to="/" className="font-display text-4xl font-bold tracking-[-0.06em]">
              {SITE.brand}
              <span className="text-[#4f7eff]">.</span>
            </Link>
            <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/45">
              Designing from {SITE.location}
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-7 gap-y-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/70"
            aria-label="Footer pages"
          >
            {ROUTES.map((route) => (
              <Link key={route.path} to={route.path} className="nav-link hover:text-white">
                {route.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-[0.15em]">
            {SITE.contact.socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                className="nav-link inline-flex items-center gap-2 text-white/80 hover:text-white"
              >
                <SocialIcon name={item.id} className="h-3.5 w-3.5 text-[#8da9fa]" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <span className="text-[10px] uppercase tracking-[0.16em] text-white/35">
              © 2026 {SITE.brand} — {SITE.ownerName}
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/60 transition hover:text-white cursor-pointer"
            >
              Back to top <span className="text-base leading-none">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function PageShell({
  children,
  includeHeader = true,
}: {
  children: ReactNode
  includeHeader?: boolean
}) {
  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#f2f0e9] text-[#071d49]">
      {includeHeader && <SiteHeader />}
      <main>{children}</main>
      <SiteFooter />
      <BackToTopButton />
    </div>
  )
}
