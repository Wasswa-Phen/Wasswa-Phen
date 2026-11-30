import { Link } from 'react-router-dom'
import { Arrow, SocialIcon } from '@/components/Icons'
import { PageShell, SiteHeader } from '@/components/Layout'
import { ProjectCtaBanner } from '@/components/ProjectCtaBanner'
import { SelectedWorkCard } from '@/components/SelectedWorkCard'
import { PROJECTS, SERVICES, SITE } from '@/data/portfolio'

const FEATURED_SERVICES = [SERVICES[0], SERVICES[1], SERVICES[4]]

export function HomePage() {
  return (
    <PageShell includeHeader={false}>
      <section className="relative min-h-screen bg-[#061b45] text-white">
        <div className="hero-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <SiteHeader overlayHero />

        <div className="relative z-10 mx-auto grid max-w-[1440px] px-5 pb-10 pt-8 md:min-h-[calc(100vh-100px)] md:grid-cols-12 md:px-10 md:pt-12 lg:px-16">
          <div className="relative z-10 flex flex-col justify-center md:col-span-8 md:pb-10">
            <p className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60 md:mb-10">
              <span className="inline-block h-px w-8 bg-[#4f7eff]" />
              {SITE.role} · {SITE.location}
            </p>
            <h1 className="font-display text-[clamp(4.2rem,11.5vw,10.5rem)] font-semibold leading-[0.74] tracking-[-0.075em]">
              WASSWA
              <br />
              STEPHEN<span className="text-[#4f7eff]">.</span>
            </h1>
            <div className="mt-8 max-w-xl md:ml-[22%] md:mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8da9fa]">
                {SITE.disciplinesLine}
              </p>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/75 md:text-lg">
                {SITE.heroStatement}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className="button-primary" to="/work">
                  Explore my work <Arrow />
                </Link>
                <Link className="button-ghost" to="/start-project">
                  Start a project
                </Link>
              </div>
            </div>
          </div>

          <div className="relative mt-12 min-h-[460px] sm:min-h-[540px] md:col-span-4 md:mt-0 md:min-h-[520px]">
            <div className="absolute inset-0 overflow-hidden border border-white/10 bg-[#102c62]">
              <img
                src={SITE.portraitSrc}
                alt={SITE.portraitAlt}
                width={1024}
                height={1024}
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover object-[center_12%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05183c]/80 via-transparent to-transparent" />
            </div>
            <div className="absolute -left-3 -top-3 border border-[#4f7eff]/60 bg-[#061b45] px-3 py-2 text-[10px] font-bold tracking-[0.2em] text-[#8da9fa]">
              01 / {SITE.brand}
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border border-white/20 bg-[#061b45]/80 px-4 py-3 backdrop-blur-md">
              <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#6eff9f]" aria-hidden="true" />
                {SITE.availability.status}
              </span>
              <span className="hidden text-[9px] uppercase tracking-[0.12em] text-white/60 lg:block">
                {SITE.availability.detail}
              </span>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45 md:col-span-12">
            <span>Focus — Craft &amp; Systems</span>
            <a href="#about-preview" className="flex items-center gap-3 transition hover:text-white">
              Scroll to explore <span className="text-[#4f7eff]">↓</span>
            </a>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3" aria-label="Social links">
                {SITE.contact.socials
                  .filter((s) => s.id !== 'email')
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="text-white/55 transition hover:text-[#4f7eff]"
                    >
                      <SocialIcon name={social.id} className="h-3.5 w-3.5" />
                    </a>
                  ))}
              </div>
              <span className="hidden text-white/20 md:inline">|</span>
              <span className="hidden md:block">Location — {SITE.locationShort}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about-preview" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow">{SITE.about.eyebrow}</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display max-w-4xl text-[clamp(2.6rem,5.8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
              {SITE.about.headlineLead}
              <span className="text-[#2f5dcc]">{SITE.about.headlineAccent}</span>
            </h2>
            <div className="mt-14 grid gap-10 border-t border-[#071d49]/20 pt-8 md:grid-cols-2">
              <div>
                <p className="text-lg leading-8 text-[#26395d]">{SITE.about.summaryPrimary}</p>
                <Link to="/about" className="text-link mt-8">
                  Learn more about Stephen <Arrow />
                </Link>
              </div>
              <div>
                <p className="text-sm leading-7 text-[#57637a]">{SITE.about.summarySecondary}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {SITE.about.competencies.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#071d49]/20 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services-preview" className="bg-[#dbe5fb] text-[#071d49]">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="eyebrow">Services / 09</p>
            </div>
            <div className="md:col-span-9">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <h2 className="font-display max-w-3xl text-[clamp(2.6rem,5.4vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.055em]">
                  Creative capability, designed around clarity.
                </h2>
                <Link to="/services" className="text-link shrink-0">
                  View all 9 services <Arrow />
                </Link>
              </div>
              <p className="mt-7 max-w-xl text-sm leading-7 text-[#4b5e83]">
                A focused set of visual and digital design services for ideas that need to communicate with confidence.
              </p>
            </div>
          </div>

          <div className="mt-20 grid border-t border-[#071d49]/20 md:grid-cols-3">
            {FEATURED_SERVICES.map((service) => (
              <Link
                key={service.title}
                to={`/start-project?service=${encodeURIComponent(service.briefOption)}`}
                className="service-card block border-b border-[#071d49]/20 px-1 py-10 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.16em] text-[#2f5dcc]">{service.number}</span>
                  <span className="service-arrow flex h-9 w-9 items-center justify-center rounded-full border border-[#071d49]/25">
                    <Arrow diagonal />
                  </span>
                </div>
                <h3 className="font-display mt-20 text-3xl font-semibold tracking-[-0.04em]">{service.title}</h3>
                <p className="mt-4 max-w-sm text-sm leading-6 text-[#53617b]">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="work-preview" className="bg-[#061b45] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="eyebrow text-[#8da9fa]">Selected Work / 01</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display max-w-4xl text-[clamp(2.6rem,5.4vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.055em]">
                Thoughtful digital design begins with the <span className="text-[#8da9fa]">right questions.</span>
              </h2>
            </div>
          </div>

          <div className="mt-20">
            <SelectedWorkCard project={PROJECTS[0]} />
          </div>

          <div className="mt-10 flex justify-end">
            <Link to="/work" className="button-ghost">
              Explore projects &amp; testimonials <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <ProjectCtaBanner />
    </PageShell>
  )
}
