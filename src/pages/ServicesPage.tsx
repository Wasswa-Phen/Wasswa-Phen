import { Link } from 'react-router-dom'
import { Arrow } from '@/components/Icons'
import { PageShell } from '@/components/Layout'
import { Reveal } from '@/components/Motion'
import { PageHeader } from '@/components/PageHeader'
import { ProjectCtaBanner } from '@/components/ProjectCtaBanner'
import { SERVICES, SITE } from '@/data/portfolio'

export function ServicesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Services / 09"
        title="Creative capability, designed around"
        accent="clarity."
        intro="A focused set of visual and digital design services for ideas that need to communicate with confidence."
        imageSrc={SITE.visuals.brandIdentity}
        imageAlt="Deep navy cloth brand guidelines book, stationery cards, and grid rulers"
        imageTag="01 — 09"
        imageCaption="Visual, Brand & Digital Systems"
      />

      {/* Full Services Grid — Consistent Canvas White with Dedicated Discipline Visuals */}
      <section className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid border-t border-brand-border sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal
                key={service.number}
                delay={(idx % 3) * 85}
                className="border-b border-brand-border sm:max-lg:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <Link
                  to={`/start-project?service=${encodeURIComponent(service.briefOption)}`}
                  className="service-card group flex h-full flex-col justify-between px-2 py-8 sm:px-6"
                >
                  <div>
                    <div className="relative overflow-hidden border border-brand-border bg-brand-navy">
                      <img
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute left-3 top-3 border border-white/20 bg-brand-navy/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-brand-accent backdrop-blur-sm">
                        {service.number}
                      </span>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-action">
                        {service.category}
                      </p>
                      <span className="service-arrow flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-brand-navy">
                        <Arrow diagonal />
                      </span>
                    </div>

                    <h2 className="font-display mt-4 text-2xl font-semibold tracking-[-0.04em] md:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-brand-navy/80">{service.description}</p>
                  </div>

                  <span className="mt-7 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-action transition group-hover:translate-x-1">
                    <span>Start a brief for this service</span>
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectCtaBanner />
    </PageShell>
  )
}
