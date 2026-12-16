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
          <div className="flex items-center gap-3">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--dt-rust)]" />
              <span>SECTOR 01 // ABOUT</span>
            </p>
            <div aria-hidden="true" className="doom-hazard-divider" />
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--dt-text)]">
            Focused on building things that work.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--dt-muted)]">
            I am a Computer Science Engineering (AI &amp; ML) student at{' '}
            <span className="font-medium text-[var(--dt-text)]">{PROFILE.institute}</span> (
            {PROFILE.studyPeriod}). Over the past two years of coding—including more than a year in
            web and app development—I have focused on learning by building end-to-end projects rather
            than stopping at theory.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--dt-muted)]">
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
                className="doom-panel doom-scanlines relative flex items-start gap-4 overflow-hidden rounded-md border p-5 hover:-translate-y-0.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--dt-accent)]/30 bg-[var(--dt-accent-soft)] text-[var(--dt-accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--dt-text)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--dt-muted)]">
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
