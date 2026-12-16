import { Terminal, Wrench } from 'lucide-react';
import { PROGRAMMING_FOUNDATIONS, PROJECT_TOOL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-[var(--dt-border)] bg-[var(--dt-bg-alt)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--dt-rust)]" />
              <span>SECTOR 02 // SKILLS</span>
            </p>
            <div aria-hidden="true" className="doom-hazard-divider" />
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--dt-text)]">
            Foundations &amp; Project Stack
          </h2>
          <p className="mt-3 text-base text-[var(--dt-muted)]">
            Core languages separated clearly from the frameworks, APIs, and platforms verified across
            published GitHub projects.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Programming Foundations */}
          <div className="doom-panel doom-scanlines relative overflow-hidden rounded-md border p-6 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--dt-accent)]/30 bg-[var(--dt-accent-soft)] text-[var(--dt-accent)]">
                <Terminal className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--dt-text)]">
                  Programming Foundations
                </h3>
                <p className="text-xs text-[var(--dt-muted)]">Confirmed core languages</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {PROGRAMMING_FOUNDATIONS.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between gap-4 rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-4 py-3"
                >
                  <span className="font-mono text-sm font-semibold text-[var(--dt-text)]">
                    {lang.name}
                  </span>
                  <span className="text-right text-xs text-[var(--dt-muted)]">{lang.focus}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Used in Projects */}
          <div className="doom-panel doom-scanlines relative overflow-hidden rounded-md border p-6 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--dt-rust)]/35 bg-[var(--dt-rust)]/10 text-[var(--dt-rust)]">
                <Wrench className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--dt-text)]">
                  Tools Used in Projects
                </h3>
                <p className="text-xs text-[var(--dt-muted)]">
                  Verified from repository manifests &amp; source code
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {PROJECT_TOOL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] p-4"
                >
                  <h4 className="font-display text-sm font-semibold text-[var(--dt-text)]">
                    {group.title}
                  </h4>
                  <p className="mt-1 text-[11px] text-[var(--dt-muted)]">{group.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-sm border border-[var(--dt-border)] bg-[var(--dt-surface)] px-2.5 py-1 font-mono text-xs text-[var(--dt-text)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
