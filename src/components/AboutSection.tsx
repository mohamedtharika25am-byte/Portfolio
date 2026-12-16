import { PortfolioProfile } from '../hooks/usePortfolioData';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  profile: PortfolioProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal>
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--dt-rust)]" />
              <span>SECTOR 01 // ABOUT</span>
            </p>
            <div aria-hidden="true" className="doom-hazard-divider" />
          </div>

          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--dt-text)]">
            Building software that solves real problems.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[var(--dt-muted)]">
            I&apos;m Mohamed Tharik, currently pursuing B.E. CSE (AI &amp; ML) at{' '}
            <span className="font-medium text-[var(--dt-text)]">{profile.institute}</span> (
            {profile.studyPeriod}). Over the last two years of coding—including more than a year
            building web and mobile apps—I&apos;ve learned the most by taking real ideas and turning
            them into working software.
          </p>

          <p className="mt-4 text-base leading-relaxed text-[var(--dt-muted)]">
            Right now I spend my time developing <span className="font-medium text-[var(--dt-text)]">KIRAHT AI</span>,
            building Android utilities like <span className="font-medium text-[var(--dt-text)]">Kaiko</span>,
            and shipping web tools with React, TypeScript, FastAPI, and Python. I enjoy clean logic,
            steady debugging, and making every iteration more reliable than the last.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
