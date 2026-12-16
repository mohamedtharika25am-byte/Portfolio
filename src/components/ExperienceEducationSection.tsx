import { Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { PortfolioProfile } from '../hooks/usePortfolioData';
import { Reveal } from './Reveal';

interface ExperienceEducationSectionProps {
  profile: PortfolioProfile;
  experiencePoints: string[];
}

export function ExperienceEducationSection({
  profile,
  experiencePoints,
}: ExperienceEducationSectionProps) {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Experience */}
        <Reveal>
          <div className="doom-panel doom-scanlines relative h-full overflow-hidden rounded-md border p-6 sm:p-8">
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
              {profile.codingExperience}
            </h2>
            <p className="mt-1 font-mono text-xs font-medium text-[var(--dt-muted)]">
              Since college start · {profile.webExperience}
            </p>

            <ul className="mt-6 space-y-3.5">
              {experiencePoints.map((point) => (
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
        </Reveal>

        {/* Education */}
        <Reveal delayMs={100}>
          <div
            id="education"
            className="doom-panel doom-scanlines relative flex h-full flex-col justify-between overflow-hidden rounded-md border p-6 sm:p-8"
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
                {profile.institute}
              </h2>
              <p className="mt-2 text-base font-medium text-[var(--dt-text)]/90">{profile.degree}</p>
              <p className="mt-2 inline-flex items-center rounded-sm border border-[var(--dt-accent)]/35 bg-[var(--dt-accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--dt-accent)]">
                {profile.studyPeriod}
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
        </Reveal>
      </div>
    </section>
  );
}
