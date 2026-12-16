import { Code2, Cpu, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const PILLARS = [
  {
    icon: Layers,
    title: 'Practical Digital Products',
    text: 'Turning real student, educator, and everyday problems into usable web apps, diagnostics dashboards, and mobile tools.',
  },
  {
    icon: Code2,
    title: 'Consistent Hands-On Learning',
    text: 'Strengthening fundamentals in C, C++, Java, Python, and HTML while picking up React, TypeScript, FastAPI, and Kotlin through shipping.',
  },
  {
    icon: Cpu,
    title: 'Idea to Working Software',
    text: 'Using structured engineering, iterative debugging, and occasional AI-assisted prototyping to move concepts into testable builds.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            01 // About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Focused on building things that work.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            I am a Computer Science Engineering (AI &amp; ML) student at{' '}
            <span className="font-medium text-slate-900 dark:text-white">{PROFILE.institute}</span>{' '}
            ({PROFILE.studyPeriod}). Over the past two years of coding—including more than a year in
            web and app development—I have focused on learning by building end-to-end projects rather
            than stopping at theory.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Whether it is a full-stack React &amp; Supabase celebration app, a FastAPI Wi-Fi
            heatmap tool, a local LLM desktop assistant, or a Kotlin emergency SOS prototype, I care
            about clear logic, clean interfaces, and steady iteration.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="doom-panel flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-[#0c1015]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
