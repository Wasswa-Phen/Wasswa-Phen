import { ButtonLink } from '@/components/Button'
import { QuoteMarkIcon } from '@/components/Icons'
import { PageShell } from '@/components/Layout'
import { EditorialImage, Reveal } from '@/components/Motion'
import { PageHeader } from '@/components/PageHeader'
import { ProjectCtaBanner } from '@/components/ProjectCtaBanner'
import { SelectedWorkCard } from '@/components/SelectedWorkCard'
import { PROJECTS, SITE } from '@/data/portfolio'

export function WorkPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Selected Work / 01"
        title="Thoughtful digital design begins with the"
        accent="right questions."
        intro="My approach brings visual communication, interface thinking and technical curiosity together. Every design direction is shaped to be clear, useful and built with intention."
        actionLabel="Start a conversation"
        actionTo="/contact"
        imageSrc={SITE.visuals.philosophyArchitecture}
        imageAlt="Architectural stone and deep navy glass geometry representing structured digital systems"
        imageTag="SELECTED WORK"
        imageCaption="Intentional Digital Architecture"
      />

      {/* Selected Work — Navy */}
      <section className="bg-brand-navy pb-16 pt-2 text-white md:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <div className="space-y-12">
            {PROJECTS.map((project) => (
              <SelectedWorkCard key={project.id} project={project} showHighlights />
            ))}
          </div>

          {/* Architectural Execution Breakdown */}
          <div className="mt-10 grid gap-6 border-t border-white/15 pt-10 md:grid-cols-2">
            <Reveal delay={0}>
              <EditorialImage
                src={SITE.visuals.webUiux}
                alt="Modular UI architecture and structured academic navigation grid"
                indexTag="01 · ARCHITECTURE"
                caption="Structured Information Hierarchy"
                surface="dark"
                aspectClass="aspect-[16/9]"
              />
            </Reveal>
            <Reveal delay={100}>
              <EditorialImage
                src={SITE.visuals.landingPages}
                alt="Responsive school web layout engineered for desktop and mobile clarity"
                indexTag="02 · ACCESSIBILITY"
                caption="Responsive Desktop & Mobile Delivery"
                surface="dark"
                aspectClass="aspect-[16/9]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Client Testimonials — Canvas White */}
      <section id="testimonials" className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <EditorialImage
                src={SITE.visuals.studioCraft}
                alt="Studio design notebook, specification cards, and structured UI layout"
                indexTag="PARTNERSHIPS"
                caption="Built for Long-Term Value"
                surface="light"
                parallax
                aspectClass="aspect-[16/11]"
              />
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-brand-action">Client Testimonials</p>
                <h2 className="font-display mt-5 max-w-3xl text-[clamp(2.3rem,4.6vw,4.3rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
                  Experiences worth sharing.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-brand-navy/80">
                  A dedicated space for genuine client feedback as it becomes available.
                </p>
              </Reveal>

              <Reveal delay={100} as="article" className="mt-8 border border-brand-border bg-white p-7 md:p-9">
                <div className="flex flex-col gap-6 md:flex-row md:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-brand-navy text-brand-accent">
                    <QuoteMarkIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-brand-navy">
                      Client testimonials will appear here
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-brand-slate">
                      Genuine client feedback will be published in this space upon project delivery and client sign-off.
                    </p>
                  </div>
                  <div className="md:ml-auto">
                    <span className="inline-block border border-brand-border bg-brand-canvas px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-navy">
                      Ready for feedback
                    </span>
                  </div>
                </div>
                <div className="mt-7 border-t border-brand-border pt-6">
                  <ButtonLink to="/start-project" variant="tertiary" surface="light" icon="arrow">
                    Start a project to collaborate
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ProjectCtaBanner />
    </PageShell>
  )
}
