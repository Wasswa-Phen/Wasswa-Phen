import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/Button'
import { Arrow, SocialIcon } from '@/components/Icons'
import { PageShell, SiteHeader } from '@/components/Layout'
import { EditorialImage, HeroBackdrop, Reveal } from '@/components/Motion'
import { ProjectCtaBanner } from '@/components/ProjectCtaBanner'
import { SelectedWorkCard } from '@/components/SelectedWorkCard'
import { PROJECTS, SERVICES, SITE } from '@/data/portfolio'

const FEATURED_SERVICES = [SERVICES[0], SERVICES[1], SERVICES[4]]

export function HomePage() {
  return (
    <PageShell includeHeader={false}>
      {/* Hero — Full-Bleed Architectural Background Image with Brand Navy Scrim */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <HeroBackdrop src={SITE.visuals.heroHome} />
        <SiteHeader overlayHero />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-8 pt-8 md:px-10 md:pb-10 md:pt-12 lg:px-16 lg:pt-14">
          <div className="grid gap-10 md:grid-cols-12 md:items-center lg:gap-12">
            <div className="relative z-10 flex flex-col md:col-span-8">
              <Reveal delay={0}>
                <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70 md:mb-8">
                  <span className="inline-block h-px w-8 bg-brand-accent" />
                  {SITE.role} · {SITE.location}
                </p>
              </Reveal>

              <h1 className="font-display text-[clamp(3.8rem,10.5vw,9.4rem)] font-semibold leading-[0.8] tracking-[-0.075em]">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line-reveal" style={{ animationDelay: '40ms' }}>
                    WASSWA
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span className="hero-line-reveal" style={{ animationDelay: '130ms' }}>
                    STEPHEN<span className="text-brand-accent">.</span>
                  </span>
                </span>
              </h1>

              <div className="mt-6 max-w-xl md:ml-[18%] md:mt-7">
                <Reveal delay={200}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                    {SITE.disciplinesLine}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <p className="mt-4 max-w-lg text-base leading-7 text-white/80 md:text-lg">
                    {SITE.heroStatement}
                  </p>
                </Reveal>
                <Reveal delay={320}>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <ButtonLink to="/work" variant="primary" icon="arrow">
                      Explore my work
                    </ButtonLink>
                    <ButtonLink to="/start-project" variant="secondary" surface="dark" icon="diagonal">
                      Start a project
                    </ButtonLink>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="relative md:col-span-4">
              <EditorialImage
                src={SITE.portraitSrc}
                alt={SITE.portraitAlt}
                surface="dark"
                priority
                parallax
                delay={120}
                aspectClass="aspect-[4/4.6] md:aspect-auto md:h-[470px] lg:h-[520px]"
                imgClassName="object-cover object-[center_12%]"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-navy/85 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between border border-white/20 bg-brand-navy/90 px-4 py-3 backdrop-blur-sm">
                  <span className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.16em]">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="status-pulse-ring absolute inset-0 rounded-full bg-brand-accent" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-accent" />
                    </span>
                    {SITE.availability.status}
                  </span>
                  <span className="hidden text-[9px] uppercase tracking-[0.14em] text-white/65 lg:block">
                    {SITE.availability.detail}
                  </span>
                </div>
              </EditorialImage>

              <div className="pointer-events-none absolute -left-2.5 -top-2.5 z-20 border border-brand-accent/70 bg-brand-navy px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-brand-accent">
                01 / {SITE.brand}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60 md:mt-12">
            <span>Focus — Craft &amp; Systems</span>
            <a href="#about-preview" className="flex items-center gap-2.5 transition hover:text-white">
              Scroll to explore <span className="text-brand-accent">↓</span>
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
                      className="text-white/65 transition hover:text-brand-accent"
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

      {/* About Preview — Canvas White with Studio Visual */}
      <section id="about-preview" className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <EditorialImage
                src={SITE.visuals.studioCraft}
                alt="Creative technologist studio workspace with geometric UI wireframes and brand swatch cards"
                indexTag="02 / STUDIO"
                caption="Design · Code · Systems"
                surface="light"
                parallax
                aspectClass="aspect-[16/11]"
              />
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0}>
                <p className="eyebrow text-brand-action">{SITE.about.eyebrow}</p>
                <h2 className="font-display mt-5 text-[clamp(2.3rem,4.8vw,4.4rem)] font-semibold leading-[0.96] tracking-[-0.055em]">
                  {SITE.about.headlineLead}
                  <span className="text-brand-action">{SITE.about.headlineAccent}</span>
                </h2>
              </Reveal>

              <Reveal delay={100} className="mt-8 grid gap-8 border-t border-brand-border pt-7 md:grid-cols-2">
                <div>
                  <p className="text-base leading-7 text-brand-navy md:text-lg">{SITE.about.summaryPrimary}</p>
                  <div className="mt-6">
                    <ButtonLink to="/about" variant="tertiary" surface="light" icon="arrow">
                      Learn more about Stephen
                    </ButtonLink>
                  </div>
                </div>
                <div>
                  <p className="text-sm leading-7 text-brand-navy/80">{SITE.about.summarySecondary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {SITE.about.competencies.map((skill) => (
                      <span
                        key={skill}
                        className="border border-brand-border bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-navy"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Section Divider */}
      <div className="bg-brand-canvas">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <div className="border-t border-brand-border" />
        </div>
      </div>

      {/* Services Preview — Consistent Canvas White with Visual Discipline Cards */}
      <section id="services-preview" className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-3">
              <p className="eyebrow text-brand-action">Services / 09</p>
            </Reveal>
            <Reveal delay={70} className="md:col-span-9">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <h2 className="font-display max-w-3xl text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                  Creative capability, designed around clarity.
                </h2>
                <ButtonLink
                  to="/services"
                  variant="tertiary"
                  surface="light"
                  icon="arrow"
                  className="shrink-0"
                >
                  View all 9 services
                </ButtonLink>
              </div>
              <p className="mt-6 max-w-xl text-sm leading-7 text-brand-navy/80">
                A focused set of visual and digital design services for ideas that need to communicate with confidence.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid border-t border-brand-border md:mt-14 md:grid-cols-3">
            {FEATURED_SERVICES.map((service, idx) => (
              <Reveal
                key={service.title}
                delay={idx * 90}
                className="border-b border-brand-border md:border-r md:last:border-r-0"
              >
                <Link
                  to={`/start-project?service=${encodeURIComponent(service.briefOption)}`}
                  className="service-card group flex h-full flex-col justify-between px-2 py-8 md:px-6"
                >
                  <div>
                    <div className="overflow-hidden border border-brand-border bg-brand-navy">
                      <img
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold tracking-[0.16em] text-brand-action">{service.number}</span>
                        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-navy/70">
                          {service.category}
                        </p>
                      </div>
                      <span className="service-arrow flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-brand-navy">
                        <Arrow diagonal />
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-semibold tracking-[-0.04em] md:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-brand-navy/80">{service.description}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Preview — Navy */}
      <section id="work-preview" className="bg-brand-navy text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-3">
              <p className="eyebrow text-brand-accent">Selected Work / 01</p>
            </Reveal>
            <Reveal delay={70} className="md:col-span-9">
              <h2 className="font-display max-w-4xl text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                Thoughtful digital design begins with the{' '}
                <span className="text-brand-accent">right questions.</span>
              </h2>
            </Reveal>
          </div>

          <div className="mt-12 md:mt-14">
            <SelectedWorkCard project={PROJECTS[0]} />
          </div>

          <Reveal delay={120} className="mt-8 flex justify-end">
            <ButtonLink to="/work" variant="secondary" surface="dark" icon="arrow">
              Explore projects &amp; testimonials
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <ProjectCtaBanner />
    </PageShell>
  )
}
