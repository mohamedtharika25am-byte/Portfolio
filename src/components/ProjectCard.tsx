import { ArrowUpRight, ExternalLink, Github, Images, Info } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  compact?: boolean;
}

export function ProjectCard({ project, onSelect, compact = false }: ProjectCardProps) {
  const cover = project.screenshots?.[0];
  const screenshotCount = project.screenshots?.length ?? 0;

  return (
    <article className="doom-panel group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-zinc-800 dark:bg-[#0c1015] dark:hover:border-emerald-500/40">
      <div>
        {/* Subtle top accent strip */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full"
          style={{
            background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
          }}
        />

        {cover && (
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open ${project.title} screenshots and details`}
            className="relative block aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-950 text-left dark:border-slate-800"
          >
            <img
              src={cover.src}
              alt={`${project.title} — ${cover.caption}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            {screenshotCount > 1 && (
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-950/85 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-sm">
                <Images className="h-3 w-3 text-emerald-400" />
                <span>{screenshotCount} views</span>
              </span>
            )}
          </button>
        )}

        <div className={compact ? 'p-5' : 'p-6'}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {project.categoryLabel}
            </span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300">
              {project.statusLabel}
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            {project.subtitle}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.purpose}
          </p>

          {project.roleNote && (
            <p className="mt-3 rounded-lg border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-xs leading-relaxed text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/5 dark:text-amber-200">
              {project.roleNote}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-6 py-3.5 dark:border-slate-800/80 dark:bg-slate-950/40">
        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>Code</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <span>Live</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
        >
          <Info className="h-3.5 w-3.5" />
          <span>Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
