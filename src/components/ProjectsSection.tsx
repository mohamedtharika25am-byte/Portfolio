import { useState } from 'react';
import { FEATURED_PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'AI & Backend', value: 'ai' },
  { label: 'Android', value: 'mobile' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleFeatured =
    filter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="border-t border-[var(--dt-border)] bg-[var(--dt-bg-alt)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
                <span className="doom-signal-dot h-1.5 w-1.5 rounded-full bg-[var(--dt-accent)]" />
                <span>SECTOR 05 // ACTIVE SYSTEMS</span>
              </p>
              <div aria-hidden="true" className="doom-hazard-divider" />
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--dt-text)]">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-[var(--dt-muted)]">
              Selected builds across personal AI, Android app development, and fullstack web tools.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter featured projects"
            className="flex flex-wrap gap-1.5 rounded-sm border border-[var(--dt-border)] bg-[var(--dt-surface)] p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`rounded-sm px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? 'doom-cta'
                      : 'text-[var(--dt-muted)] hover:bg-[var(--dt-surface-elevated)] hover:text-[var(--dt-text)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleFeatured.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
