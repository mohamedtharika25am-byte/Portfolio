import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const slidesCount = project.screenshots?.length ?? 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (slidesCount > 1 && e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % slidesCount);
      }
      if (slidesCount > 1 && e.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + slidesCount) % slidesCount);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots ?? [];
  const currentShot = screenshots[activeSlide];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="doom-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="h-1 w-full"
          style={{
            background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
          }}
        />

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--dt-accent)]">
                {project.categoryLabel} · {project.statusLabel}
              </span>
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-2xl font-bold text-[var(--dt-text)]"
              >
                {project.title}
              </h3>
              <p className="mt-0.5 text-sm text-[var(--dt-muted)]">{project.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="doom-clip-sm inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] text-[var(--dt-muted)] transition-colors hover:border-[var(--dt-border-active)] hover:text-[var(--dt-text)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {currentShot && (
            <div className="mt-5">
              <div className="relative aspect-video overflow-hidden rounded-sm border border-[var(--dt-border)] bg-[#08090a]">
                <img
                  src={currentShot.src}
                  alt={`${project.title} — ${currentShot.caption}`}
                  className="h-full w-full object-contain"
                />

                {screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length)
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm border border-[var(--dt-border)] bg-[#0c0d0e]/90 text-[#e6e3da] backdrop-blur-sm transition-colors hover:border-[var(--dt-accent)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev + 1) % screenshots.length)}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm border border-[var(--dt-border)] bg-[#0c0d0e]/90 text-[#e6e3da] backdrop-blur-sm transition-colors hover:border-[var(--dt-accent)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[var(--dt-muted)]">{currentShot.caption}</p>
                {screenshots.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`View screenshot ${idx + 1}`}
                        className={`h-2 rounded-sm transition-all ${
                          idx === activeSlide
                            ? 'w-6 bg-[var(--dt-accent)]'
                            : 'w-2 bg-[var(--dt-border)] hover:bg-[var(--dt-muted)]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-5 space-y-5">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--dt-muted)]">
                Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--dt-text)]/90">
                {project.description}
              </p>
            </div>

            {project.roleNote && (
              <div className="rounded-sm border border-[var(--dt-rust)]/35 bg-[var(--dt-rust)]/10 p-3.5 text-xs leading-relaxed text-[var(--dt-text)]">
                <span className="font-semibold">Collaboration &amp; Role: </span>
                {project.roleNote}
              </div>
            )}

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--dt-muted)]">
                Verified Engineering Highlights
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--dt-text)]/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dt-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--dt-muted)]">
                Verified Tech Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-2.5 py-1 font-mono text-xs text-[var(--dt-text)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-dashed border-[var(--dt-border)] pt-5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-4 py-2.5 text-sm font-semibold text-[var(--dt-text)] transition-colors hover:border-[var(--dt-border-active)]"
            >
              <Github className="h-4 w-4" />
              <span>View Repository</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="doom-cta doom-clip-sm inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
