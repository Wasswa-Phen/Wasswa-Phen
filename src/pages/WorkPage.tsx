import { ButtonLink } from '@/components/Button'
import { QuoteMarkIcon } from '@/components/Icons'
import { PageShell } from '@/components/Layout'
import { PageHeader } from '@/components/PageHeader'
import { ProjectCtaBanner } from '@/components/ProjectCtaBanner'
import { SelectedWorkCard } from '@/components/SelectedWorkCard'
import { PROJECTS } from '@/data/portfolio'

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
      />

      {/* Selected Work — Navy */}
      <section className="bg-brand-navy pb-16 pt-2 text-white md:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <div className="space-y-12">
            {PROJECTS.map((project) => (
              <SelectedWorkCard key={project.id} project={project} showHighlights />
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials — Canvas White */}
      <section id="testimonials" className="bg-brand-canvas text-brand-navy">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="eyebrow text-brand-action">Client Testimonials</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display max-w-3xl text-[clamp(2.4rem,4.8vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
                Experiences worth sharing.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-brand-navy/80">
                A dedicated space for genuine client feedback as it becomes available.
              </p>

              <article className="mt-10 border border-brand-border bg-white p-8 md:p-10">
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
              </article>
            </div>
          </div>
        </div>
      </section>

      <ProjectCtaBanner />
    </PageShell>
  )
}
