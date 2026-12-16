import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PortfolioProfile } from '../hooks/usePortfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  profile: PortfolioProfile;
}

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'GitHub', href: '#github', id: 'github' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ theme, onToggleTheme, profile }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      // Scroll-spy for active section
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[var(--dt-border)] bg-[var(--dt-surface)]/95 backdrop-blur-md'
          : 'border-b border-[var(--dt-border)]/50 bg-[var(--dt-bg)]/85 backdrop-blur-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[var(--dt-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0b110d]"
      >
        Skip to main content
      </a>

      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-[var(--dt-accent)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[var(--dt-text)]"
          >
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-sm border border-[var(--dt-accent)]/60 bg-[var(--dt-accent-soft)] font-mono text-xs font-semibold text-[var(--dt-accent)] shadow-[0_0_12px_-3px_var(--dt-accent-glow)]">
              {!avatarError ? (
                <img
                  src="/avatar.jpg"
                  alt={profile.name}
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                profile.initials
              )}
            </span>
            <span>Mohamed Tharik</span>
            <span className="text-[var(--dt-accent)]">.</span>
          </a>

          <span className="doom-clip-sm hidden items-center gap-1.5 border border-[var(--dt-border)] bg-[var(--dt-surface-elevated)] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--dt-accent)] sm:inline-flex">
            <span className="doom-signal-dot h-1.5 w-1.5 rounded-full bg-[var(--dt-accent)]" />
            <span>SYSTEM ONLINE</span>
          </span>
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-sm border px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'border-[var(--dt-accent)]/50 bg-[var(--dt-accent-soft)] text-[var(--dt-accent)]'
                    : 'border-transparent text-[var(--dt-muted)] hover:border-[var(--dt-border)] hover:bg-[var(--dt-surface-elevated)] hover:text-[var(--dt-text)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="doom-clip-sm inline-flex h-10 w-10 items-center justify-center border border-[var(--dt-border)] bg-[var(--dt-surface)] text-[var(--dt-muted)] transition-colors hover:border-[var(--dt-border-active)] hover:text-[var(--dt-text)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="doom-clip-sm inline-flex h-10 w-10 items-center justify-center border border-[var(--dt-border)] bg-[var(--dt-surface)] text-[var(--dt-muted)] transition-colors hover:border-[var(--dt-border-active)] hover:text-[var(--dt-text)] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[var(--dt-border)] bg-[var(--dt-surface)]/95 px-4 py-3 backdrop-blur-md md:hidden">
          <div className="mb-2 flex items-center gap-2 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--dt-accent)]">
            <span className="doom-signal-dot h-1.5 w-1.5 rounded-full bg-[var(--dt-accent)]" />
            <span>SYSTEM ONLINE</span>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-sm px-3 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--dt-muted)] hover:bg-[var(--dt-surface-elevated)] hover:text-[var(--dt-text)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
