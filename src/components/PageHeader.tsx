import { ButtonLink } from '@/components/Button'
import { HeroBackdrop, Reveal } from '@/components/Motion'
import { SITE } from '@/data/portfolio'

export function PageHeader({
  eyebrow,
  title,
  accent,
  intro,
  actionLabel,
  actionTo,
  backgroundSrc = SITE.visuals.philosophyArchitecture,
  backgroundAlt = '',
  imageTag,
  imageCaption,
}: {
  eyebrow: string
  title: string
  accent?: string
  intro: string
  actionLabel?: string
  actionTo?: string
  backgroundSrc?: string
  backgroundAlt?: string
  imageTag?: string
  imageCaption?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/15 bg-brand-navy text-white">
      <HeroBackdrop src={backgroundSrc} alt={backgroundAlt} />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-12 pt-14 md:px-10 md:pb-16 md:pt-20 lg:px-16 lg:pt-24">
        <div className="grid gap-8 md:grid-cols-12 md:items-end lg:gap-12">
          <div className="md:col-span-7 lg:col-span-8">
            <Reveal delay={0}>
              <p className="eyebrow text-brand-accent">{eyebrow}</p>
            </Reveal>
            <Reveal delay={70}>
              <h1 className="font-display mt-6 text-[clamp(2.65rem,6.2vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.06em]">
                {title}
                {accent && <span className="text-brand-accent"> {accent}</span>}
              </h1>
            </Reveal>
          </div>

          <Reveal
            delay={130}
            className="border-l-2 border-brand-accent bg-brand-navy/60 p-5 backdrop-blur-sm md:col-span-5 md:p-6 lg:col-span-4"
          >
            <p className="text-sm leading-7 text-white/90 md:text-base">{intro}</p>
            {actionLabel && actionTo && (
              <div className="mt-5">
                <ButtonLink to={actionTo} variant="tertiary" surface="dark" icon="arrow">
                  {actionLabel}
                </ButtonLink>
              </div>
            )}
          </Reveal>
        </div>

        {(imageTag || imageCaption) && (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65 md:mt-14">
            <span>{imageTag ?? SITE.brand}</span>
            <span>{imageCaption ?? `Location — ${SITE.locationShort}`}</span>
          </div>
        )}
      </div>
    </section>
  )
}
