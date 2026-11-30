import { Arrow } from '@/components/Icons'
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
      <div className="project-visual relative min-h-[420px] overflow-hidden p-6 md:min-h-[580px] md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,#3a6ddd_0%,transparent_42%),linear-gradient(145deg,#e9eefb,#b9c9e8)]" />
        <div className="relative flex h-full items-center justify-center">
          <div className="school-card w-[88%] max-w-md rotate-[-4deg] bg-white p-7 text-[#071d49] shadow-2xl md:p-10">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#071d49]/10 bg-[#f7f9ff] p-1.5">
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
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#2f5dcc]">
                  Junior School
                </p>
              </div>
            </div>
            <div className="mt-12 border-t border-[#071d49]/15 pt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4b5e83]">
                {project.tag}
              </p>
              <p className="font-display mt-2 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                {project.displayUrl}
              </p>
              <div className="mt-7 flex gap-2" aria-hidden="true">
                <span className="h-2 w-14 bg-[#2f5dcc]" />
                <span className="h-2 w-8 bg-[#e52421]" />
                <span className="h-2 w-4 bg-[#f5b82e]" />
              </div>
            </div>
          </div>
        </div>
        <span className="absolute bottom-5 left-5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#071d49]/65">
          {project.category}
        </span>
      </div>

      <div className="flex flex-col justify-between p-7 md:p-12 lg:p-14">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8da9fa]">
            {project.category} · {project.number}
          </p>
          <h3 className="font-display mt-7 text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
            {project.title}
          </h3>
          <p className="mt-7 max-w-lg text-base leading-7 text-white/70">{project.description}</p>

          {showHighlights && (
            <div className="mt-8 flex flex-wrap gap-2">
              {project.highlights.map((item) => (
                <span
                  key={item}
                  className="border border-white/15 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8da9fa]"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-14">
          <p className="mb-5 text-[10px] uppercase tracking-[0.18em] text-white/45">{project.tag}</p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-y border-white/15 py-5 font-display text-xl font-semibold transition hover:border-[#8da9fa] hover:text-[#8da9fa]"
          >
            <span>Visit {project.displayUrl}</span>
            <Arrow diagonal />
          </a>
        </div>
      </div>
    </article>
  )
}
