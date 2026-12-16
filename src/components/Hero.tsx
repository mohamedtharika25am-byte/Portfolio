import { useState } from 'react';
import { ArrowDownRight, Github, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  const [photoIdx, setPhotoIdx] = useState(0);
  const hasMoreCandidates = photoIdx < PROFILE.profilePhotos.length;

  const handlePhotoError = () => {
    setPhotoIdx((prev) => prev + 1);
  };

  return (
    <section
      id="top"
      className="bg-grid-pattern relative overflow-hidden border-b border-slate-200/70 dark:border-zinc-800/80"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-red-500/10 blur-3xl dark:bg-red-600/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-fade-in lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>B.E. CSE (AI &amp; ML) · {PROFILE.studyPeriod}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium uppercase tracking-wider text-emerald-600 sm:text-base dark:text-emerald-400">
              {PROFILE.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="doom-cta inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-emerald-400"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-transparent px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100/70 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/60"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-3 dark:border-slate-800/80">
              <div>
                <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  2 Years
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Coding experience (college start)
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  1+ Year
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Web &amp; app building
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  8 Verified
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Featured &amp; repo builds
                </p>
              </div>
            </div>
          </div>

          <div className="animate-fade-in lg:col-span-4">
            <div className="doom-panel relative mx-auto max-w-[300px] rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-[#0c1015]/90">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-px -top-px h-4 w-4 rounded-tl-2xl border-l-2 border-t-2 border-emerald-500/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 rounded-br-2xl border-b-2 border-r-2 border-emerald-500/70"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-100 via-slate-50 to-emerald-50 dark:border-zinc-800 dark:from-zinc-950 dark:via-[#0b1015] dark:to-emerald-950/35">
                {hasMoreCandidates ? (
                  <img
                    src={PROFILE.profilePhotos[photoIdx]}
                    alt={`${PROFILE.name} portrait`}
                    onError={handlePhotoError}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${PROFILE.name} initials placeholder`}
                    className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 font-display text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
                      {PROFILE.initials}
                    </div>
                    <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                      Add /public/profile.jpg
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 space-y-1.5">
                <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {PROFILE.name}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{PROFILE.institute}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
