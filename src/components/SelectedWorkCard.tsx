import { ButtonLink } from '@/components/Button'
import { Reveal } from '@/components/Motion'
import type { ProjectItem } from '@/data/portfolio'

export function SelectedWorkCard({
  project,
  showHighlights = false,
}: {
  project: ProjectItem
  showHighlights?: boolean
}) {
  return (
    <Reveal as="article" className="grid overflow-hidden border border-white/15 lg:grid-cols-12">
      <div className="project-visual group relative min-h-[360px] overflow-hidden bg-brand-navy sm:min-h-[440px] lg:col-span-7 lg:min-h-[520px]">
        <img
          src={project.showcaseSrc}
          alt={project.showcaseAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/15 to-transparent"
          aria-hidden="true"
        />

        <span className="pointer-events-none absolute left-4 top-4 border border-white/20 bg-brand-navy/85 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-brand-accent backdrop-blur-sm">
          {project.number} · LIVE PLATFORM
        </span>

        {/* Authentic Client Crest Overlay Card */}
        <div className="school-card absolute bottom-5 left-5 right-5 border border-brand-border bg-white p-4 text-brand-navy shadow-xl sm:right-auto sm:w-80 sm:p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-brand-border bg-brand-canvas p-1">
              <img
                src={project.logoSrc}
                alt={project.logoAlt}
                width={777}
                height={800}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base font-bold leading-tight">T &amp; T Junior School</p>
              <p className="mt-0.5 truncate text-[10px] font-bold uppercase tracking-[0.18em] text-brand-action">
                {project.displayUrl}
              </p>
            </div>
          </div>
          <div className="mt-3.5 flex items-center justify-between border-t border-brand-border pt-2.5">
            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-slate">
              {project.tag}
            </span>
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-1 w-8 bg-brand-navy" />
              <span className="h-1 w-5 bg-brand-action" />
              <span className="h-1 w-3 bg-brand-accent" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between bg-brand-navy p-7 text-white md:p-10 lg:col-span-5 lg:p-12">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">
            {project.category} · {project.number}
          </p>
          <h3 className="font-display mt-5 text-3xl font-semibold tracking-[-0.045em] md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-5 text-base leading-7 text-white/80">{project.description}</p>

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

        <div className="mt-10 border-t border-white/15 pt-6">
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
    </Reveal>
  )
}
