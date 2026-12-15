import { useState } from 'react';
import { FEATURED_PROJECTS, OTHER_PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: 'All Featured', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'Applied AI & Systems', value: 'ai' },
  { label: 'Android & Mobile', value: 'mobile' },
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
      className="border-t border-slate-200/70 bg-slate-100/50 dark:border-slate-800/70 dark:bg-slate-900/25"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              05 // Featured Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Selected Engineering Work
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Every project below is verified directly from repository source code, manifests, and
              documentation—highlighting real architecture and problem-solving.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter featured projects"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900/80"
          >
            {FILTERS.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleFeatured.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
          ))}
        </div>

        {/* Other Projects */}
        <div className="mt-16 border-t border-slate-200/80 pt-12 dark:border-slate-800/80">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              06 // Other Projects
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Additional Verified Repositories
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Prototypes and domain interfaces exploring GIS workflows and bilingual web design.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {OTHER_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
                compact
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
