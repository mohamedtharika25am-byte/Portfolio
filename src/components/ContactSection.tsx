import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: user can still click mailto link
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--dt-border)] bg-[var(--dt-bg-alt)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--dt-accent)]">
              <span className="doom-signal-dot h-1.5 w-1.5 rounded-full bg-[var(--dt-accent)]" />
              <span>SECTOR 08 // CONTACT</span>
            </p>
            <div aria-hidden="true" className="doom-hazard-divider" />
          </div>
          <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--dt-rust)]">
            OPEN COMMUNICATION CHANNEL
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--dt-text)]">
            Get in Touch
          </h2>
          <p className="mt-3 text-base text-[var(--dt-muted)]">
            Open to student collaborations, hackathons, internships, and conversations around web
            development, Android app building, and applied AI.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {/* Email Card */}
          <div className="doom-panel doom-scanlines relative flex flex-col justify-between overflow-hidden rounded-md border p-6">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--dt-accent)]/30 bg-[var(--dt-accent-soft)] text-[var(--dt-accent)]">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--dt-text)]">
                Email
              </h3>
              <p className="mt-1 break-all font-mono text-xs text-[var(--dt-muted)]">
                {PROFILE.email}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="doom-cta doom-clip-sm inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-semibold transition-colors"
              >
                <span>Send Email</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-3 py-2 text-xs font-semibold text-[var(--dt-text)] transition-colors hover:border-[var(--dt-border-active)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--dt-accent)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="doom-panel doom-scanlines group relative flex flex-col justify-between overflow-hidden rounded-md border p-6 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--dt-rust)]/35 bg-[var(--dt-rust)]/10 text-[var(--dt-rust)]">
                <Linkedin className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--dt-text)]">
                LinkedIn
              </h3>
              <p className="mt-1 text-xs text-[var(--dt-muted)]">
                Connect for academic &amp; developer updates
              </p>
            </div>

            <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--dt-accent)] group-hover:underline">
              <span>Open LinkedIn Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          </a>

          {/* GitHub Card */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="doom-panel doom-scanlines group relative flex flex-col justify-between overflow-hidden rounded-md border p-6 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] text-[var(--dt-text)]">
                <Github className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--dt-text)]">
                GitHub
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--dt-muted)]">
                @{PROFILE.githubUsername}
              </p>
            </div>

            <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--dt-accent)] group-hover:underline">
              <span>Inspect Source Code</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
