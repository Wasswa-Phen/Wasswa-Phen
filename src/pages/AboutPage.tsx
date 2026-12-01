import { ButtonLink } from '@/components/Button'
import { PageShell } from '@/components/Layout'
import { PageHeader } from '@/components/PageHeader'
import { ProjectCtaBanner } from '@/components/ProjectCtaBanner'
import { SITE } from '@/data/portfolio'

export function AboutPage() {
  const { about, education } = SITE

  return (
    <PageShell>
      <PageHeader
        eyebrow={about.eyebrow}
        title="Where visual thinking meets"
        accent="purposeful technology."
        intro={about.summaryPrimary}
      />

      {/* Profile & Biography — Canvas White */}
      <section className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-brand-border bg-brand-navy">
                <img
                  src={SITE.portraitSrc}
                  alt={SITE.portraitAlt}
                  width={1024}
                  height={1024}
                  className="aspect-[4/4.3] w-full object-cover object-[center_12%]"
                />
                <div className="border-t border-white/15 bg-brand-navy p-6 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">
                    {SITE.ownerName} · {SITE.brand}
                  </p>
                  <p className="mt-2 text-sm text-white/85">{education.program}</p>
                  <p className="mt-1 text-xs text-white/60">{education.institution}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="eyebrow text-brand-action">Profile &amp; Discipline</p>
                <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.04em] md:text-5xl">
                  {about.summarySecondary}
                </h2>
                <p className="mt-6 text-base leading-8 text-brand-navy/80 md:text-lg">{about.extendedBio}</p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {about.competencies.map((skill) => (
                    <span
                      key={skill}
                      className="border border-brand-border bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-navy"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-10 border-t border-brand-border">
                  {about.technicalFocus.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-2 border-b border-brand-border py-5 sm:grid-cols-12 sm:items-center"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-action sm:col-span-5">
                        {row.label}
                      </p>
                      <p className="text-sm text-brand-navy sm:col-span-7">{row.items}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink to="/services" variant="primary" icon="arrow">
                  Explore all 9 services
                </ButtonLink>
                <ButtonLink to="/work" variant="secondary" surface="light" icon="arrow">
                  View selected work
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy — Navy */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div className="hero-grid absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="eyebrow text-brand-accent">{about.philosophy.eyebrow}</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display max-w-4xl text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                {about.philosophy.statement}
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
                {about.philosophy.description}
              </p>
            </div>
          </div>

          <div className="mt-14 grid border-t border-white/15 md:grid-cols-3">
            {about.philosophy.pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="border-b border-white/15 py-9 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-brand-accent">{pillar.number}</span>
                <h3 className="font-display mt-7 text-2xl font-semibold tracking-[-0.03em]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/75">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectCtaBanner />
    </PageShell>
  )
}
