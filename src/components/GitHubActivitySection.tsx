import { ExternalLink, GitBranch, GitFork, Github, Radio, Star } from 'lucide-react';
import { useGitHubStats } from '../hooks/useGitHubStats';
import { PortfolioProfile } from '../hooks/usePortfolioData';
import { AnimatedCounter } from './AnimatedCounter';
import { Reveal } from './Reveal';

interface GitHubActivitySectionProps {
  profile: PortfolioProfile;
  highlights: { label: string; value: string; detail: string }[];
}

export function GitHubActivitySection({ profile, highlights }: GitHubActivitySectionProps) {
  const gh = useGitHubStats(profile.githubUsername);

  return (
    <section id="github" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal>
        <div className="doom-panel doom-scanlines relative overflow-hidden rounded-md border p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--dt-rust)]" />
                  <span>SECTOR 07 // GITHUB &amp; CONTRIBUTIONS</span>
                </p>
                <div aria-hidden="true" className="doom-hazard-divider hidden sm:block" />
                {gh.isLive && (
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--dt-accent)]/40 bg-[var(--dt-accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--dt-accent)]">
                    <Radio className="h-3 w-3" />
                    <span>LIVE SYNC {gh.lastUpdated ? `· ${gh.lastUpdated}` : ''}</span>
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--dt-text)] sm:text-3xl">
                Open Source, Labs &amp; Iterative Commits
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--dt-muted)] sm:text-base">
                Browse commit histories, problem-solving practice, and project repositories under{' '}
                <span className="font-mono font-medium text-[var(--dt-text)]">
                  @{profile.githubUsername}
                </span>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="doom-cta doom-clip-sm inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={`${profile.githubUrl}?tab=repositories`}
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
            {highlights.map((item, idx) => {
              let dynamicValue: React.ReactNode = item.value;
              if (gh.isLive) {
                if (idx === 0 && gh.publicRepos !== null) {
                  dynamicValue = <AnimatedCounter target={gh.publicRepos} />;
                } else if (idx === 1 && gh.totalStars !== null) {
                  dynamicValue = (
                    <span>
                      <AnimatedCounter target={gh.totalStars} />{' '}
                      <span className="font-mono text-xs font-normal text-[var(--dt-muted)]">
                        Stars
                      </span>
                    </span>
                  );
                } else if (idx === 2 && gh.followers !== null) {
                  dynamicValue = (
                    <span>
                      <AnimatedCounter target={gh.followers} />{' '}
                      <span className="font-mono text-xs font-normal text-[var(--dt-muted)]">
                        Followers
                      </span>
                    </span>
                  );
                }
              }

              const dynamicLabel =
                gh.isLive && idx === 1
                  ? 'Repository Stars'
                  : gh.isLive && idx === 2
                    ? 'GitHub Followers'
                    : item.label;

              return (
                <div
                  key={item.label}
                  className="rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] p-4"
                >
                  <p className="font-mono text-xs text-[var(--dt-muted)]">{dynamicLabel}</p>
                  <p className="mt-1 font-display text-xl font-bold text-[var(--dt-text)]">
                    {dynamicValue}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--dt-muted)]">{item.detail}</p>
                </div>
              );
            })}
          </div>

          {gh.recentRepos.length > 0 && (
            <div className="mt-6 border-t border-dashed border-[var(--dt-border)] pt-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--dt-muted)]">
                RECENTLY UPDATED REPOSITORIES
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {gh.recentRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] p-3.5 transition-colors hover:border-[var(--dt-border-active)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-xs font-semibold text-[var(--dt-text)] group-hover:text-[var(--dt-accent)]">
                          {repo.name}
                        </span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-[var(--dt-muted)]" />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs text-[var(--dt-muted)]">
                        {repo.description || 'Active repository'}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-[var(--dt-muted)]">
                      {repo.language && (
                        <span className="text-[var(--dt-accent)]">{repo.language}</span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" />
                        {repo.forks}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
