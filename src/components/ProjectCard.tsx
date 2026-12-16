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
    <article className="doom-panel doom-scanlines group relative flex h-full flex-col justify-between overflow-hidden rounded-md border hover:-translate-y-0.5">
      <div>
        {/* Subtle top signal strip */}
        <div
          aria-hidden="true"
          className="h-1 w-full opacity-90"
          style={{
            background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
          }}
        />

        {cover && (
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open ${project.title} screenshots and details`}
            className="relative block aspect-video w-full overflow-hidden border-b border-[var(--dt-border)] bg-[#08090a] text-left"
          >
            <img
              src={cover.src}
              alt={`${project.title} — ${cover.caption}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            {screenshotCount > 1 && (
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-sm border border-[var(--dt-border)] bg-[#0c0d0e]/90 px-2 py-0.5 font-mono text-[11px] font-medium text-[#e6e3da] backdrop-blur-sm">
                <Images className="h-3 w-3 text-[var(--dt-accent)]" />
                <span>{screenshotCount} views</span>
              </span>
            )}
          </button>
        )}

        <div className={compact ? 'p-5' : 'p-6'}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--dt-accent)]">
              {project.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--dt-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--dt-accent)]" />
              <span>{project.statusLabel}</span>
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--dt-text)]">
            {project.title}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-[var(--dt-muted)]">{project.subtitle}</p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--dt-muted)]">{project.purpose}</p>

          {project.roleNote && (
            <p className="mt-3 rounded-sm border border-[var(--dt-rust)]/35 bg-[var(--dt-rust)]/10 px-3 py-2 text-xs leading-relaxed text-[var(--dt-text)]">
              {project.roleNote}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-2 py-0.5 font-mono text-[11px] text-[var(--dt-text)]/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--dt-border)] bg-[var(--dt-bg-alt)]/75 px-6 py-3.5">
        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--dt-border)] bg-[var(--dt-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--dt-text)] transition-colors hover:border-[var(--dt-border-active)] hover:bg-[var(--dt-surface-elevated)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>Code</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="doom-cta doom-clip-sm inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-semibold transition-colors"
            >
              <span>Live</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--dt-muted)] transition-colors hover:text-[var(--dt-accent)]"
        >
          <Info className="h-3.5 w-3.5" />
          <span>Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
