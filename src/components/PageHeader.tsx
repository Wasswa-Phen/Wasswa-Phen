import { Link } from 'react-router-dom'
import { Arrow } from '@/components/Icons'

export function PageHeader({
  eyebrow,
  title,
  accent,
  intro,
  actionLabel,
  actionTo,
}: {
  eyebrow: string
  title: string
  accent?: string
  intro: string
  actionLabel?: string
  actionTo?: string
}) {
  return (
    <section className="relative overflow-hidden bg-[#061b45] text-white">
      <div className="hero-grid absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-20 pt-16 md:px-10 md:pb-24 md:pt-20 lg:px-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow text-[#8da9fa]">{eyebrow}</p>
            <h1 className="font-display mt-7 text-[clamp(2.75rem,6.5vw,5.75rem)] font-semibold leading-[0.92] tracking-[-0.06em]">
              {title}
              {accent && <span className="text-[#4f7eff]"> {accent}</span>}
            </h1>
          </div>
          <div className="border-l border-white/15 pl-6 md:col-span-4">
            <p className="text-sm leading-7 text-white/75 md:text-base">{intro}</p>
            {actionLabel && actionTo && (
              <Link
                to={actionTo}
                className="mt-6 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8da9fa] transition hover:text-white"
              >
                <span>{actionLabel}</span>
                <Arrow />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
