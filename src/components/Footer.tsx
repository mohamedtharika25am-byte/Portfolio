import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-zinc-800/90 dark:bg-[#06080a]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            {PROFILE.name}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            © {year} · Built with React, Vite, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  );
}
