import { Terminal, Wrench } from 'lucide-react';
import { PROGRAMMING_FOUNDATIONS, PROJECT_TOOL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200/70 bg-slate-100/50 dark:border-zinc-800/80 dark:bg-[#090c10]/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            02 // Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Foundations &amp; Project Stack
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Core languages separated clearly from the frameworks, APIs, and platforms verified across
            published GitHub projects.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Programming Foundations */}
          <div className="doom-panel rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-zinc-800 dark:bg-[#0c1015]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Terminal className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Programming Foundations
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Confirmed core languages
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {PROGRAMMING_FOUNDATIONS.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                    {lang.name}
                  </span>
                  <span className="text-right text-xs text-slate-600 dark:text-slate-400">
                    {lang.focus}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Used in Projects */}
          <div className="doom-panel rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-zinc-800 dark:bg-[#0c1015]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <Wrench className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Tools Used in Projects
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Verified from repository manifests &amp; source code
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {PROJECT_TOOL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {group.title}
                  </h4>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {group.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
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
