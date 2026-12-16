import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'AI & Backend', value: 'ai' },
  { label: 'Android', value: 'mobile' },
];

interface ProjectsSectionProps {
  projects: ProjectItem[];
  selectedTech: string | null;
  onClearTech: () => void;
}

export function ProjectsSection({
  projects,
  selectedTech,
  onClearTech,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleFeatured = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const techNeedle = selectedTech?.trim().toLowerCase() ?? '';

    return projects.filter((project) => {
      if (filter !== 'all' && project.category !== filter) return false;

      if (techNeedle) {
        const matchesTech = project.techStack.some((t) => {
          const lower = t.toLowerCase();
          return lower.includes(techNeedle) || techNeedle.includes(lower);
        });
        if (!matchesTech) return false;
      }

      if (q) {
        const haystack = [
          project.title,
          project.subtitle,
          project.purpose,
          project.description,
          project.categoryLabel,
          ...project.techStack,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [projects, filter, searchQuery, selectedTech]);

  const hasActiveFilters = filter !== 'all' || searchQuery.trim().length > 0 || Boolean(selectedTech);

  const handleResetFilters = () => {
    setFilter('all');
    setSearchQuery('');
    onClearTech();
  };

  return (
    <section
      id="projects"
      className="border-t border-[var(--dt-border)] bg-[var(--dt-bg-alt)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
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

          {/* Search & Live Filter Telemetry */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dt-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech stack..."
                aria-label="Search projects or tech stack"
                className="w-full rounded-sm border border-[var(--dt-border)] bg-[var(--dt-surface)] py-2 pl-9 pr-8 font-mono text-xs text-[var(--dt-text)] placeholder:text-[var(--dt-muted)] focus:border-[var(--dt-accent)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--dt-muted)] hover:text-[var(--dt-text)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--dt-muted)]">
              {selectedTech && (
                <button
                  type="button"
                  onClick={onClearTech}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--dt-accent)]/50 bg-[var(--dt-accent-soft)] px-2.5 py-1 text-[var(--dt-accent)] transition-colors hover:bg-[var(--dt-accent)]/20"
                >
                  <span>STACK: {selectedTech}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              <span>
                SHOWING {visibleFeatured.length} OF {projects.length} SYSTEMS
              </span>
            </div>
          </div>
        </Reveal>

        {visibleFeatured.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleFeatured.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 70}>
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="doom-panel mt-8 rounded-md border p-10 text-center">
            <p className="font-mono text-sm font-semibold text-[var(--dt-text)]">
              NO MATCHING SYSTEMS FOUND
            </p>
            <p className="mt-2 text-xs text-[var(--dt-muted)]">
              No projects matched your current search or stack filter.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="doom-cta doom-clip-sm mt-5 inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
