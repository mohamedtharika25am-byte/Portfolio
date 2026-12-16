import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--dt-border)] bg-[var(--dt-bg)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-[var(--dt-text)]">
            {PROFILE.name}
          </p>
          <p className="mt-0.5 text-xs text-[var(--dt-muted)]">
            © {year} · Built with React, Vite, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <a
          href="#top"
          className="doom-clip-sm inline-flex items-center gap-1.5 border border-[var(--dt-border)] bg-[var(--dt-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--dt-muted)] transition-colors hover:border-[var(--dt-border-active)] hover:text-[var(--dt-text)]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  );
}
