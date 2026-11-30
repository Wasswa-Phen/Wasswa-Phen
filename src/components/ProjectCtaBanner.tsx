import { Link } from 'react-router-dom'
import { Arrow } from '@/components/Icons'

export function ProjectCtaBanner() {
  return (
    <section className="bg-[#4f7eff] text-[#04183e]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28 lg:px-16">
        <p className="eyebrow">Start a project</p>
        <div className="mt-10 grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2 className="font-display text-[clamp(3.3rem,7.8vw,8rem)] font-semibold leading-[0.84] tracking-[-0.07em]">
              Let’s create
              <br />
              something exceptional.
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-sm leading-7 text-[#04183e]/90">
              Have an idea, a design need, or a digital experience to shape? Share your requirements and estimated
              budget in UGX.
            </p>
            <Link
              to="/start-project"
              className="mt-8 flex items-center justify-between border-t border-[#04183e]/40 py-5 text-xs font-bold uppercase tracking-[0.16em] transition hover:border-[#04183e]"
            >
              <span>Start a project</span>
              <Arrow diagonal />
            </Link>
            <Link
              to="/contact"
              className="flex items-center justify-between border-t border-[#04183e]/20 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#04183e]/75 transition hover:text-[#04183e]"
            >
              <span>Direct contact &amp; inquiry</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
