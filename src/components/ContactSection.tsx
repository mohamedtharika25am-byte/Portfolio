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
      className="border-t border-slate-200/70 bg-slate-100/50 dark:border-zinc-800/80 dark:bg-[#090c10]/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            08 // Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Get in Touch
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Open to student collaborations, hackathons, internships, and conversations around web
            development, Android app building, and applied AI.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {/* Email Card */}
          <div className="doom-panel flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#0c1015]">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                Email
              </h3>
              <p className="mt-1 break-all font-mono text-xs text-slate-600 dark:text-slate-300">
                {PROFILE.email}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                <span>Send Email</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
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
            className="doom-panel group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-sky-500/40 dark:border-zinc-800 dark:bg-[#0c1015]"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <Linkedin className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                LinkedIn
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Connect for academic &amp; developer updates
              </p>
            </div>

            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 group-hover:underline dark:text-sky-400">
              <span>Open LinkedIn Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          </a>

          {/* GitHub Card */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="doom-panel group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-[#0c1015]"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Github className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                GitHub
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                @{PROFILE.githubUsername}
              </p>
            </div>

            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 group-hover:underline dark:text-emerald-400">
              <span>Inspect Source Code</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
