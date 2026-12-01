import { ButtonLink } from '@/components/Button'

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
    <section className="relative overflow-hidden bg-brand-navy text-white">
      <div className="hero-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-14 pt-12 md:px-10 md:pb-20 md:pt-16 lg:px-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow text-brand-accent">{eyebrow}</p>
            <h1 className="font-display mt-6 text-[clamp(2.6rem,6.2vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.06em]">
              {title}
              {accent && <span className="text-brand-accent"> {accent}</span>}
            </h1>
          </div>
          <div className="border-l border-white/15 pl-6 md:col-span-4">
            <p className="text-sm leading-7 text-white/80 md:text-base">{intro}</p>
            {actionLabel && actionTo && (
              <div className="mt-6">
                <ButtonLink to={actionTo} variant="tertiary" surface="dark" icon="arrow">
                  {actionLabel}
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
