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
        <div className="doom-panel rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#0c1015]">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              03 // Experience
            </p>
            <Briefcase className="h-5 w-5 text-emerald-500" />
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
            {PROFILE.codingExperience}
          </h2>
          <p className="mt-1 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
            Since college start · {PROFILE.webExperience}
          </p>

          <ul className="mt-6 space-y-3.5">
            {EXPERIENCE_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 dark:border-emerald-400/20 dark:bg-emerald-500/5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Currently Developing
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <span className="font-semibold">KIRAHT AI</span> — Actively evolving a personal AI
              assistant with hybrid local Ollama + Gemini failover, voice recognition, desktop
              automation, and integrated productivity modules.
            </p>
          </div>
        </div>

        {/* Education */}
        <div
          id="education"
          className="doom-panel flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#0c1015]"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                04 // Education
              </p>
              <GraduationCap className="h-5 w-5 text-sky-500" />
            </div>

            <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {PROFILE.institute}
            </h2>
            <p className="mt-2 text-base font-medium text-slate-700 dark:text-slate-200">
              {PROFILE.degree}
            </p>
            <p className="mt-2 inline-flex items-center rounded-md border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-300">
              {PROFILE.studyPeriod}
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Academic &amp; Technical Focus
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Building core engineering discipline in data structures, C/C++, Java, and Python
              alongside hands-on AI/ML, web systems, and Android application development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
