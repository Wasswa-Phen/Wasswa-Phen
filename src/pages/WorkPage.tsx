import { Link } from 'react-router-dom'
import { Arrow, QuoteMarkIcon } from '@/components/Icons'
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

      <section className="bg-[#061b45] pb-24 pt-4 text-white md:pb-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <div className="space-y-12">
            {PROJECTS.map((project) => (
              <SelectedWorkCard key={project.id} project={project} showHighlights />
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-[#f2f0e9] text-[#071d49]">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="eyebrow">Client Testimonials</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display max-w-3xl text-[clamp(2.4rem,5vw,4.8rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
                Experiences worth sharing.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#4b5e83]">
                A dedicated space for genuine client feedback as it becomes available.
              </p>

              <article className="mt-12 border border-[#071d49]/15 bg-white p-8 md:p-12">
                <div className="flex flex-col gap-8 md:flex-row md:items-center">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#061b45] text-[#8da9fa]">
                    <QuoteMarkIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#071d49]">
                      Client testimonials will appear here
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-[#57637a]">
                      Genuine client feedback will be published in this space upon project delivery and client sign-off.
                    </p>
                  </div>
                  <div className="md:ml-auto">
                    <span className="inline-block border border-[#071d49]/20 bg-[#dbe5fb]/50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2f5dcc]">
                      Ready for feedback
                    </span>
                  </div>
                </div>
                <div className="mt-8 border-t border-[#071d49]/15 pt-6">
                  <Link to="/start-project" className="text-link">
                    Start a project to collaborate <Arrow />
                  </Link>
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
