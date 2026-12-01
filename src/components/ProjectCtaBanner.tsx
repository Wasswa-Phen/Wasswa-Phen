import { ButtonLink } from '@/components/Button'

export function ProjectCtaBanner() {
  return (
    <section className="relative overflow-hidden border-t border-white/15 bg-brand-navy text-white">
      <div className="hero-grid absolute inset-0 opacity-15" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
        <p className="eyebrow text-brand-accent">Start a project</p>
        <div className="mt-8 grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2 className="font-display text-[clamp(2.8rem,7vw,6.8rem)] font-semibold leading-[0.88] tracking-[-0.065em]">
              Let’s create
              <br />
              something <span className="text-brand-accent">exceptional.</span>
            </h2>
          </div>
          <div className="border-t border-white/15 pt-6 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="text-sm leading-7 text-white/80">
              Have an idea, a design need, or a digital experience to shape? Share your requirements and estimated
              budget in UGX.
            </p>
            <div className="mt-7 flex flex-col gap-3">
              <ButtonLink to="/start-project" variant="primary" icon="diagonal" fullWidth>
                Start a project
              </ButtonLink>
              <ButtonLink to="/contact" variant="secondary" surface="dark" icon="arrow" fullWidth>
                Direct contact &amp; inquiry
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
