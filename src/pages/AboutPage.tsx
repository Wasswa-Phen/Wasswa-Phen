import { Link } from 'react-router-dom'
import { Arrow } from '@/components/Icons'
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

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden border border-[#071d49]/15 bg-[#061b45]">
              <img
                src={SITE.portraitSrc}
                alt={SITE.portraitAlt}
                width={1024}
                height={1024}
                className="aspect-[4/4.3] w-full object-cover object-[center_12%]"
              />
              <div className="border-t border-white/15 bg-[#061b45] p-6 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8da9fa]">
                  {SITE.ownerName} · {SITE.brand}
                </p>
                <p className="mt-2 text-sm text-white/80">{education.program}</p>
                <p className="mt-1 text-xs text-white/55">{education.institution}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="eyebrow">Profile &amp; Discipline</p>
              <h2 className="font-display mt-6 text-3xl font-semibold leading-[1.08] tracking-[-0.04em] md:text-5xl">
                {about.summarySecondary}
              </h2>
              <p className="mt-8 text-base leading-8 text-[#4b5e83] md:text-lg">{about.extendedBio}</p>

              <div className="mt-10 flex flex-wrap gap-2">
                {about.competencies.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[#071d49]/20 bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-12 border-t border-[#071d49]/20">
                {about.technicalFocus.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-2 border-b border-[#071d49]/20 py-5 sm:grid-cols-12 sm:items-center"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2f5dcc] sm:col-span-5">
                      {row.label}
                    </p>
                    <p className="text-sm text-[#26395d] sm:col-span-7">{row.items}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/services" className="button-dark">
                Explore all 9 services <Arrow />
              </Link>
              <Link to="/work" className="button-outline-dark">
                View selected work <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#061b45] text-white">
        <div className="hero-grid absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="eyebrow text-[#8da9fa]">{about.philosophy.eyebrow}</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                {about.philosophy.statement}
              </h2>
              <p className="mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                {about.philosophy.description}
              </p>
            </div>
          </div>

          <div className="mt-20 grid border-t border-white/15 md:grid-cols-3">
            {about.philosophy.pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="border-b border-white/15 py-10 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-[#8da9fa]">{pillar.number}</span>
                <h3 className="font-display mt-8 text-2xl font-semibold tracking-[-0.03em]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/70">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectCtaBanner />
    </PageShell>
  )
}
