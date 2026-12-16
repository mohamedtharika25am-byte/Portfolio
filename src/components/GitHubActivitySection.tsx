import { ExternalLink, GitBranch, Github } from 'lucide-react';
import { GITHUB_HIGHLIGHTS, PROFILE } from '../data/portfolio';

export function GitHubActivitySection() {
  return (
    <section id="github" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="doom-panel overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-[#0c1015]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              07 // GitHub &amp; Contributions
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Open Source, Labs &amp; Iterative Commits
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Explore full commit histories, problem-solving exercises, placement training code, and
              team collaboration repositories on GitHub under{' '}
              <span className="font-mono font-medium text-slate-900 dark:text-white">
                @{PROFILE.githubUsername}
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              <Github className="h-4 w-4" />
              <span>View GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={`${PROFILE.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <GitBranch className="h-4 w-4" />
              <span>All Repositories</span>
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {GITHUB_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
            >
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
