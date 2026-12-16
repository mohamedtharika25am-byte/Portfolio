import { ExternalLink, GitBranch, Github } from 'lucide-react';
import { GITHUB_HIGHLIGHTS, PROFILE } from '../data/portfolio';

export function GitHubActivitySection() {
  return (
    <section id="github" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="doom-panel doom-scanlines relative overflow-hidden rounded-md border p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--dt-rust)]" />
                <span>SECTOR 07 // GITHUB &amp; CONTRIBUTIONS</span>
              </p>
              <div aria-hidden="true" className="doom-hazard-divider hidden sm:block" />
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--dt-text)] sm:text-3xl">
              Open Source, Labs &amp; Iterative Commits
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--dt-muted)] sm:text-base">
              Explore full commit histories, problem-solving exercises, placement training code, and
              team collaboration repositories on GitHub under{' '}
              <span className="font-mono font-medium text-[var(--dt-text)]">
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
              className="doom-cta doom-clip-sm inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>View GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={`${PROFILE.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-5 py-3 text-sm font-semibold text-[var(--dt-text)] transition-colors hover:border-[var(--dt-border-active)]"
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
              className="rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] p-4"
            >
              <p className="font-mono text-xs text-[var(--dt-muted)]">{item.label}</p>
              <p className="mt-1 font-display text-xl font-bold text-[var(--dt-text)]">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--dt-muted)]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
