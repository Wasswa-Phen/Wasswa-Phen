import { ButtonLink } from '@/components/Button'
import { EditorialImage, Reveal } from '@/components/Motion'
import { SITE } from '@/data/portfolio'

export function ProjectCtaBanner() {
  return (
    <section className="relative overflow-hidden border-t border-white/15 bg-brand-navy text-white">
      <div className="hero-grid absolute inset-0 opacity-15" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <EditorialImage
              src={SITE.visuals.collaborationBrief}
              alt="Architectural project blueprint sheets, stylus, and digital tablet in studio"
              indexTag="BRIEF · UGX"
              caption="Structured Scoped Intake"
              surface="dark"
              parallax
              aspectClass="aspect-[16/10]"
            />
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0}>
              <p className="eyebrow text-brand-accent">Start a project</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display mt-5 text-[clamp(2.6rem,5.8vw,5.4rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
                Let’s create
                <br />
                something <span className="text-brand-accent">exceptional.</span>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 md:text-base">
                Have an idea, a design need, or a digital experience to shape? Share your requirements, target
                timeline, and estimated budget in UGX.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/start-project" variant="primary" icon="diagonal">
                  Start a project
                </ButtonLink>
                <ButtonLink to="/contact" variant="secondary" surface="dark" icon="arrow">
                  Direct contact &amp; inquiry
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
