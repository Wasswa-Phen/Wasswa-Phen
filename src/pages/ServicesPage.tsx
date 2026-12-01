import { Link } from 'react-router-dom'
import { Arrow } from '@/components/Icons'
import { PageShell } from '@/components/Layout'
import { PageHeader } from '@/components/PageHeader'
import { ProjectCtaBanner } from '@/components/ProjectCtaBanner'
import { SERVICES } from '@/data/portfolio'

export function ServicesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Services / 09"
        title="Creative capability, designed around"
        accent="clarity."
        intro="A focused set of visual and digital design services for ideas that need to communicate with confidence."
      />

      {/* Full Services Grid — Consistent Canvas White */}
      <section className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid border-t border-brand-border sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.number}
                to={`/start-project?service=${encodeURIComponent(service.briefOption)}`}
                className="service-card group flex flex-col justify-between border-b border-brand-border px-2 py-9 sm:px-7 sm:max-lg:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold tracking-[0.16em] text-brand-action">
                        {service.number}
                      </span>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-navy/70">
                        {service.category}
                      </p>
                    </div>
                    <span className="service-arrow flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-brand-navy">
                      <Arrow diagonal />
                    </span>
                  </div>
                  <h2 className="font-display mt-12 text-3xl font-semibold tracking-[-0.04em]">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-brand-navy/80">{service.description}</p>
                </div>

                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-action transition group-hover:translate-x-0.5">
                  <span>Start a brief for this service</span>
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProjectCtaBanner />
    </PageShell>
  )
}
