import { useEffect, useState } from 'react';

interface TypewriterRoleProps {
  roles: string[];
  fallback: string;
}

export function TypewriterRole({ roles, fallback }: TypewriterRoleProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setReducedMotion(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  }, []);

  useEffect(() => {
    if (reducedMotion || roles.length === 0) return;

    const currentRole = roles[roleIdx % roles.length];
    let timeoutMs = deleting ? 36 : 62;

    if (!deleting && charIdx === currentRole.length) {
      timeoutMs = 1700;
    } else if (deleting && charIdx === 0) {
      timeoutMs = 260;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charIdx < currentRole.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === currentRole.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [roles, roleIdx, charIdx, deleting, reducedMotion]);

  if (reducedMotion || roles.length === 0) {
    return <span>{fallback}</span>;
  }

  const currentRole = roles[roleIdx % roles.length];
  const visible = currentRole.slice(0, charIdx);

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="text-[var(--dt-rust)]">&gt;</span>
      <span>{visible}</span>
      <span
        aria-hidden="true"
        className="doom-cursor inline-block h-4 w-2 bg-[var(--dt-accent)] align-middle"
      />
    </span>
  );
}
