import { type ReactNode, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ButtonLink } from '@/components/Button'
import { Arrow, SocialIcon } from '@/components/Icons'
import { ScrollProgressBar } from '@/components/Motion'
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
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-brand-navy/95 text-white backdrop-blur-md transition hover:border-brand-action hover:bg-brand-action"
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

  const navMeta: Record<string, string> = {
    '/': 'Overview & Intro',
    '/about': 'Bio & Philosophy',
    '/services': '9 Disciplines',
    '/work': 'Case Study & Feedback',
    '/contact': 'Direct Channels',
  }

  return (
    <>
      <header
        className={
          overlayHero
            ? 'relative z-30 border-b border-white/10 text-white'
            : 'sticky top-0 z-30 border-b border-white/15 bg-brand-navy/95 text-white backdrop-blur-md'
        }
        aria-label="Primary navigation"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10 lg:px-16">
          <Link
            to="/"
            className="font-display text-xl font-bold tracking-[-0.05em] text-white"
            aria-label="PHENY home"
          >
            {SITE.brand}
            <span className="text-brand-accent">.</span>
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

          <ButtonLink
            to="/start-project"
            variant={pathname === '/start-project' ? 'primary' : 'secondary'}
            surface="dark"
            icon="diagonal"
            className="hidden md:inline-flex"
          >
            Start a project
          </ButtonLink>

          <button
            type="button"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition hover:border-white md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
              <span className="h-px w-full bg-white" />
              <span className="h-px w-full bg-white" />
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="mobile-drawer-enter fixed inset-0 z-50 flex h-[100dvh] flex-col bg-brand-navy text-white md:hidden"
        >
          <div className="hero-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />

          {/* 1. Top Bar: Brand Identity, Status & Close */}
          <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/15 px-5 py-5">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="font-display text-xl font-bold tracking-[-0.05em] text-white"
                aria-label="PHENY home"
              >
                {SITE.brand}
                <span className="text-brand-accent">.</span>
              </Link>
              <span className="inline-flex items-center gap-1.5 border border-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" aria-hidden="true" />
                Available
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition hover:border-white hover:bg-white hover:text-brand-navy"
              aria-label="Close navigation menu"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                ✕
              </span>
            </button>
          </div>

          {/* 2. Middle Zone: Primary Multi-Page Navigation */}
          <div className="relative z-10 flex-1 overflow-y-auto px-5 py-6">
            <p className="eyebrow text-brand-accent">Menu</p>
            <nav className="mt-4 flex flex-col border-t border-white/15" aria-label="Mobile links">
              {PRIMARY_NAV.map((item, idx) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center justify-between border-b border-white/15 py-3.5 transition ${
                      isActive
                        ? 'border-l-2 border-l-brand-accent bg-white/[0.04] pl-3 text-white'
                        : 'text-white/85 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`text-[10px] font-bold tracking-[0.2em] ${
                            isActive ? 'text-brand-accent' : 'text-white/45'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <span className="font-display block text-xl font-semibold tracking-[-0.03em]">
                            {item.label}
                          </span>
                          <span className="block text-[10px] uppercase tracking-[0.16em] text-white/50">
                            {navMeta[item.path]}
                          </span>
                        </div>
                      </div>
                      <Arrow
                        className={`h-4 w-4 transition ${
                          isActive
                            ? 'text-brand-accent'
                            : 'text-white/40 group-hover:translate-x-0.5 group-hover:text-white'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* 3. Bottom Zone: Primary Action, Direct Channels & Social Icons */}
          <div className="relative z-10 shrink-0 border-t border-white/15 bg-brand-navy px-5 pb-6 pt-5">
            <ButtonLink
              to="/start-project"
              variant="primary"
              icon="diagonal"
              fullWidth
              onClick={() => setMenuOpen(false)}
            >
              Start a project
            </ButtonLink>

            <div className="mt-3 grid grid-cols-3 gap-2 text-[10px] font-bold uppercase tracking-[0.14em]">
              <a
                href={SITE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 border border-white/20 py-2.5 text-white/85 transition hover:border-white hover:text-white"
              >
                <SocialIcon name="whatsapp" className="h-3.5 w-3.5 text-brand-accent" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE.contact.mtnHref}
                className="flex items-center justify-center gap-1.5 border border-white/20 py-2.5 text-white/85 transition hover:border-white hover:text-white"
              >
                <SocialIcon name="phone" className="h-3.5 w-3.5 text-brand-accent" />
                <span>Call</span>
              </a>
              <a
                href={`mailto:${SITE.contact.email}`}
                className="flex items-center justify-center gap-1.5 border border-white/20 py-2.5 text-white/85 transition hover:border-white hover:text-white"
              >
                <SocialIcon name="email" className="h-3.5 w-3.5 text-brand-accent" />
                <span>Email</span>
              </a>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
                {SITE.locationShort}
              </span>
              <div className="flex items-center gap-2" aria-label="Social links">
                {SITE.contact.socials
                  .filter((s) => s.id !== 'email' && s.id !== 'whatsapp')
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-8 w-8 items-center justify-center border border-white/20 text-white/80 transition hover:border-brand-accent hover:text-white"
                    >
                      <SocialIcon name={social.id} className="h-3.5 w-3.5" />
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-brand-navy px-5 py-12 text-white md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-10 border-b border-white/15 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link to="/" className="font-display text-4xl font-bold tracking-[-0.06em]">
              {SITE.brand}
              <span className="text-brand-accent">.</span>
            </Link>
            <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/60">
              Designing from {SITE.location}
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-7 gap-y-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/75"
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
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-bold uppercase tracking-[0.15em]">
            {SITE.contact.socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                className="nav-link inline-flex items-center gap-2 text-white/80 hover:text-white"
              >
                <SocialIcon name={item.id} className="h-3.5 w-3.5 text-brand-accent" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <span className="text-[10px] uppercase tracking-[0.16em] text-white/50">
              © 2026 {SITE.brand} — {SITE.ownerName}
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex cursor-pointer items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white/75 transition hover:text-white"
            >
              Back to top <span className="text-base leading-none text-brand-accent">↑</span>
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
  const { pathname } = useLocation()

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-brand-canvas text-brand-navy">
      <ScrollProgressBar />
      {includeHeader && <SiteHeader />}
      <main key={pathname} className="route-stage">
        {children}
      </main>
      <SiteFooter />
      <BackToTopButton />
    </div>
  )
}
