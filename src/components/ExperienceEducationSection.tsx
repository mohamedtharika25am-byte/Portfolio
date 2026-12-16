import { Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const EXPERIENCE_POINTS = [
  'End-to-end project development across React/TypeScript web apps, Python FastAPI services, and Kotlin Android prototypes.',
  'Debugging, codebase cleanup, and security hardening—including acting as lead contributor on a team CVE triage platform.',
  'Git & GitHub workflow: branching, iterative commits, dependency management, README documentation, and Vercel deployment.',
  'Consistent problem-solving across academic labs, LeetCode exercises, and self-initiated software builds.',
];

export function ExperienceEducationSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Experience */}
        <div className="doom-panel doom-scanlines relative overflow-hidden rounded-md border p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--dt-rust)]" />
                <span>SECTOR 03 // EXPERIENCE</span>
              </p>
              <div aria-hidden="true" className="doom-hazard-divider hidden sm:block" />
            </div>
            <Briefcase className="h-5 w-5 text-[var(--dt-accent)]" />
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold text-[var(--dt-text)]">
            {PROFILE.codingExperience}
          </h2>
          <p className="mt-1 font-mono text-xs font-medium text-[var(--dt-muted)]">
            Since college start · {PROFILE.webExperience}
          </p>

          <ul className="mt-6 space-y-3.5">
            {EXPERIENCE_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--dt-muted)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dt-accent)]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-sm border border-[var(--dt-accent)]/30 bg-[var(--dt-accent-soft)] p-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--dt-accent)]">
              Currently Developing
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--dt-text)]">
              <span className="font-semibold">KIRAHT AI</span> — Actively evolving a personal AI
              assistant with hybrid local Ollama + Gemini failover, voice recognition, desktop
              automation, and integrated productivity modules.
            </p>
          </div>
        </div>

        {/* Education */}
        <div
          id="education"
          className="doom-panel doom-scanlines relative flex flex-col justify-between overflow-hidden rounded-md border p-6 sm:p-8"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--dt-danger)]" />
                  <span>SECTOR 04 // EDUCATION</span>
                </p>
                <div aria-hidden="true" className="doom-hazard-divider hidden sm:block" />
              </div>
              <GraduationCap className="h-5 w-5 text-[var(--dt-accent)]" />
            </div>

            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--dt-text)]">
              {PROFILE.institute}
            </h2>
            <p className="mt-2 text-base font-medium text-[var(--dt-text)]/90">{PROFILE.degree}</p>
            <p className="mt-2 inline-flex items-center rounded-sm border border-[var(--dt-accent)]/35 bg-[var(--dt-accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--dt-accent)]">
              {PROFILE.studyPeriod}
            </p>
          </div>

          <div className="mt-8 rounded-sm border border-dashed border-[var(--dt-border)] bg-[var(--dt-bg-alt)] p-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--dt-muted)]">
              Academic &amp; Technical Focus
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--dt-muted)]">
              Building core engineering discipline in data structures, C/C++, Java, and Python
              alongside hands-on AI/ML, web systems, and Android application development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
