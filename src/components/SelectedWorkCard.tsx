import { ButtonLink } from '@/components/Button'
import type { ProjectItem } from '@/data/portfolio'

export function SelectedWorkCard({
  project,
  showHighlights = false,
}: {
  project: ProjectItem
  showHighlights?: boolean
}) {
  return (
    <article className="grid overflow-hidden border border-white/15 lg:grid-cols-2">
      <div className="project-visual relative min-h-[380px] overflow-hidden bg-brand-canvas p-6 md:min-h-[500px] md:p-10">
        <div className="relative flex h-full items-center justify-center">
          <div className="school-card w-[88%] max-w-md rotate-[-3deg] border border-brand-border bg-white p-7 text-brand-navy shadow-lg md:p-10">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-brand-border bg-brand-canvas p-1.5">
                <img
                  src={project.logoSrc}
                  alt={project.logoAlt}
                  width={777}
                  height={800}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold leading-none">T &amp; T</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.24em] text-brand-action">
                  Junior School
                </p>
              </div>
            </div>
            <div className="mt-10 border-t border-brand-border pt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-slate">
                {project.tag}
              </p>
              <p className="font-display mt-2 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                {project.displayUrl}
              </p>
              <div className="mt-6 flex gap-2" aria-hidden="true">
                <span className="h-1.5 w-14 bg-brand-navy" />
                <span className="h-1.5 w-8 bg-brand-action" />
                <span className="h-1.5 w-4 bg-brand-accent" />
              </div>
            </div>
          </div>
        </div>
        <span className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-navy/70">
          {project.category}
        </span>
      </div>

      <div className="flex flex-col justify-between bg-brand-navy p-7 text-white md:p-12 lg:p-14">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">
            {project.category} · {project.number}
          </p>
          <h3 className="font-display mt-6 text-4xl font-semibold tracking-[-0.045em] md:text-5xl">
            {project.title}
          </h3>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/75">{project.description}</p>

          {showHighlights && (
            <div className="mt-7 flex flex-wrap gap-2">
              {project.highlights.map((item) => (
                <span
                  key={item}
                  className="border border-white/20 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/85"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 border-t border-white/15 pt-6">
          <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-white/55">{project.tag}</p>
          <ButtonLink
            href={project.url}
            external
            variant="tertiary"
            surface="dark"
            icon="diagonal"
          >
            Visit {project.displayUrl}
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}
