import { ButtonLink } from '@/components/Button'
import { EditorialImage, Reveal } from '@/components/Motion'

export function PageHeader({
  eyebrow,
  title,
  accent,
  intro,
  actionLabel,
  actionTo,
  imageSrc,
  imageAlt,
  imageTag,
  imageCaption,
}: {
  eyebrow: string
  title: string
  accent?: string
  intro: string
  actionLabel?: string
  actionTo?: string
  imageSrc?: string
  imageAlt?: string
  imageTag?: string
  imageCaption?: string
}) {
  return (
    <section className="relative overflow-hidden bg-brand-navy text-white">
      <div className="hero-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-14 pt-12 md:px-10 md:pb-20 md:pt-16 lg:px-16">
        {imageSrc && imageAlt ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal delay={0}>
                <p className="eyebrow text-brand-accent">{eyebrow}</p>
              </Reveal>
              <Reveal delay={70}>
                <h1 className="font-display mt-5 text-[clamp(2.5rem,5.6vw,5rem)] font-semibold leading-[0.93] tracking-[-0.06em]">
                  {title}
                  {accent && <span className="text-brand-accent"> {accent}</span>}
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <div className="mt-7 max-w-xl border-l border-white/20 pl-5">
                  <p className="text-sm leading-7 text-white/80 md:text-base">{intro}</p>
                  {actionLabel && actionTo && (
                    <div className="mt-5">
                      <ButtonLink to={actionTo} variant="tertiary" surface="dark" icon="arrow">
                        {actionLabel}
                      </ButtonLink>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src={imageSrc}
                alt={imageAlt}
                indexTag={imageTag}
                caption={imageCaption}
                surface="dark"
                priority
                parallax
                delay={110}
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Reveal delay={0}>
                <p className="eyebrow text-brand-accent">{eyebrow}</p>
              </Reveal>
              <Reveal delay={70}>
                <h1 className="font-display mt-6 text-[clamp(2.6rem,6.2vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.06em]">
                  {title}
                  {accent && <span className="text-brand-accent"> {accent}</span>}
                </h1>
              </Reveal>
            </div>
            <Reveal delay={130} className="border-l border-white/15 pl-6 md:col-span-4">
              <p className="text-sm leading-7 text-white/80 md:text-base">{intro}</p>
              {actionLabel && actionTo && (
                <div className="mt-6">
                  <ButtonLink to={actionTo} variant="tertiary" surface="dark" icon="arrow">
                    {actionLabel}
                  </ButtonLink>
                </div>
              )}
            </Reveal>
          </div>
        )}
      </div>
    </section>
  )
}
