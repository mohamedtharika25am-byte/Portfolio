import { useState } from 'react';
import { ArrowDownRight, Github, Mail, MapPin, Sparkles } from 'lucide-react';
import { PortfolioProfile } from '../hooks/usePortfolioData';
import { AnimatedCounter } from './AnimatedCounter';
import { TypewriterRole } from './TypewriterRole';

interface HeroProps {
  profile: PortfolioProfile;
  projectCount: number;
}

export function Hero({ profile, projectCount }: HeroProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const hasMoreCandidates = photoIdx < profile.profilePhotos.length;

  const handlePhotoError = () => {
    setPhotoIdx((prev) => prev + 1);
  };

  return (
    <section
      id="top"
      className="bg-grid-pattern doom-scanlines doom-noise relative overflow-hidden border-b border-[var(--dt-border)]"
    >
      <div aria-hidden="true" className="doom-radar-line" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-fade-in lg:col-span-8">
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--dt-rust)]">
              TRANSMISSION RECEIVED // PORTFOLIO ARCHIVE
            </p>

            <div className="mb-5 inline-flex items-center gap-2 rounded-sm border border-[var(--dt-accent)]/35 bg-[var(--dt-accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--dt-accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>B.E. CSE (AI &amp; ML) · {profile.studyPeriod}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--dt-text)] sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-3 min-h-[1.75rem] font-mono text-sm font-medium uppercase tracking-wider text-[var(--dt-accent)] sm:text-base">
              <TypewriterRole roles={profile.roles} fallback={profile.role} />
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--dt-muted)] sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="doom-cta doom-clip-sm inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-all"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--dt-border)] bg-[var(--dt-surface)] px-5 py-3 text-sm font-semibold text-[var(--dt-text)] transition-colors hover:border-[var(--dt-border-active)] hover:bg-[var(--dt-surface-elevated)]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--dt-border)] bg-transparent px-5 py-3 text-sm font-semibold text-[var(--dt-muted)] transition-colors hover:border-[var(--dt-border-active)] hover:bg-[var(--dt-surface)] hover:text-[var(--dt-text)]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 border-t border-dashed border-[var(--dt-border)] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-xl font-bold text-[var(--dt-text)]">
                  <AnimatedCounter target={2} suffix=" Years" />
                </p>
                <p className="text-xs text-[var(--dt-muted)]">Hands-on coding</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[var(--dt-text)]">
                  <AnimatedCounter target={1} suffix="+ Year" />
                </p>
                <p className="text-xs text-[var(--dt-muted)]">Web &amp; app building</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-xl font-bold text-[var(--dt-text)]">
                  <AnimatedCounter target={projectCount} suffix=" Core" />
                </p>
                <p className="text-xs text-[var(--dt-muted)]">Featured builds</p>
              </div>
            </div>
          </div>

          <div className="animate-fade-in lg:col-span-4">
            <div className="doom-panel doom-clip-sm relative mx-auto max-w-[300px] border p-4 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-[var(--dt-accent)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-[var(--dt-rust)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[var(--dt-danger)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-[var(--dt-accent)]"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)]">
                {hasMoreCandidates ? (
                  <img
                    src={profile.profilePhotos[photoIdx]}
                    alt={`${profile.name} portrait`}
                    onError={handlePhotoError}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${profile.name} initials placeholder`}
                    className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-sm border border-[var(--dt-accent)]/40 bg-[var(--dt-accent-soft)] font-display text-3xl font-bold tracking-tight text-[var(--dt-accent)]">
                      {profile.initials}
                    </div>
                    <p className="mt-4 font-mono text-xs text-[var(--dt-muted)]">
                      Add /public/profile.jpg
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 space-y-1.5 border-t border-dashed border-[var(--dt-border)] pt-3">
                <p className="font-display text-base font-semibold text-[var(--dt-text)]">
                  {profile.name}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-[var(--dt-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--dt-accent)]" />
                  <span>{profile.institute}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
