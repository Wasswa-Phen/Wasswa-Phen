import { Link } from 'react-router-dom'
import { Arrow } from '@/components/Icons'
import { PageShell } from '@/components/Layout'
import { PageHeader } from '@/components/PageHeader'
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

      <section className="bg-[#dbe5fb] text-[#071d49]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="grid border-t border-[#071d49]/20 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.number}
                to={`/start-project?service=${encodeURIComponent(service.briefOption)}`}
                className="service-card group flex flex-col justify-between border-b border-[#071d49]/20 px-2 py-10 sm:px-7 sm:max-lg:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold tracking-[0.16em] text-[#2f5dcc]">{service.number}</span>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#4b5e83]">
                        {service.category}
                      </p>
                    </div>
                    <span className="service-arrow flex h-9 w-9 items-center justify-center rounded-full border border-[#071d49]/25">
                      <Arrow diagonal />
                    </span>
                  </div>
                  <h2 className="font-display mt-16 text-3xl font-semibold tracking-[-0.04em]">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-[#53617b]">{service.description}</p>
                </div>

                <span className="mt-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2f5dcc] opacity-80 transition group-hover:opacity-100">
                  <span>Start a brief for this service</span>
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f2f0e9] px-5 py-20 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto max-w-[1440px] border border-[#071d49]/15 bg-[#061b45] p-8 text-white md:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow text-[#8da9fa]">Tailored Collaboration</p>
              <h2 className="font-display mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] md:text-5xl">
                Need a customized design or development solution?
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
                Let’s discuss the requirements of your project and formulate a clear visual direction that delivers
                impact.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link to="/start-project" className="button-primary">
                Start a project <Arrow diagonal />
              </Link>
              <Link to="/contact" className="button-ghost">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
