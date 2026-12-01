import { ButtonLink } from '@/components/Button'
import { PageShell } from '@/components/Layout'

export function NotFoundPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div className="hero-grid absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <p className="eyebrow text-brand-accent">Error 404</p>
          <h1 className="font-display mt-7 text-[clamp(3rem,8.5vw,7rem)] font-semibold leading-[0.88] tracking-[-0.06em]">
            Page not found<span className="text-brand-accent">.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/80">
            The route you requested could not be found. Return to the main portfolio or explore services and selected
            work.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/" variant="primary" icon="arrow">
              Return home
            </ButtonLink>
            <ButtonLink to="/work" variant="secondary" surface="dark" icon="arrow">
              Selected work
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
