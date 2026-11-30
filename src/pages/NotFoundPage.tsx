import { Link } from 'react-router-dom'
import { Arrow } from '@/components/Icons'
import { PageShell } from '@/components/Layout'

export function NotFoundPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-[#061b45] text-white">
        <div className="hero-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36 lg:px-16">
          <p className="eyebrow text-[#8da9fa]">Error 404</p>
          <h1 className="font-display mt-7 text-[clamp(3.2rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.06em]">
            Page not found<span className="text-[#4f7eff]">.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-white/75">
            The route you requested could not be found. Return to the main portfolio or explore services and selected
            work.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/" className="button-primary">
              Return home <Arrow />
            </Link>
            <Link to="/work" className="button-ghost">
              Selected work
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
