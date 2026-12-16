import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PortfolioProfile } from '../hooks/usePortfolioData';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  profile: PortfolioProfile;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'mailto_fallback' | 'error';

export function ContactSection({ profile }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: user can still click mailto link
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim() || 'Portfolio Inquiry';
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setStatusMessage('Please fill in your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: trimmedName,
            email: trimmedEmail,
            subject: `[Portfolio] ${trimmedSubject}`,
            message: trimmedMessage,
            from_name: 'Portfolio Contact Terminal',
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to send message.');
        }
        setStatus('success');
        setStatusMessage('Transmission delivered! I will get back to you soon.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      }

      if (formspreeId) {
        const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formspreeId)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
          }),
        });
        if (!res.ok) {
          throw new Error('Failed to send message via Formspree.');
        }
        setStatus('success');
        setStatusMessage('Transmission delivered! I will get back to you soon.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      }

      // Zero-config fallback: open pre-filled mailto draft
      const body = `Hi ${profile.name},\n\n${trimmedMessage}\n\n--\n${trimmedName}\n${trimmedEmail}`;
      const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
        trimmedSubject,
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;

      setStatus('mailto_fallback');
      setStatusMessage(
        'Opened your email client with the pre-filled message. (Add VITE_WEB3FORMS_KEY for direct in-page delivery.)',
      );
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err instanceof Error ? err.message : 'Transmission failed. Please try email directly.',
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--dt-border)] bg-[var(--dt-bg-alt)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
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
              Open to collaborations, hackathons, internships, and conversations around fullstack
              development, DevOps, and machine learning.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive Contact Form */}
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="doom-panel doom-scanlines relative overflow-hidden rounded-md border p-6 sm:p-8"
              noValidate
            >
              <div className="flex items-center justify-between gap-3 border-b border-dashed border-[var(--dt-border)] pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--dt-text)]">
                    Send Direct Transmission
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--dt-muted)]">
                    {web3FormsKey || formspreeId
                      ? 'API CHANNEL ACTIVE · INSTANT DELIVERY'
                      : 'EMAIL HANDOFF MODE · READY'}
                  </p>
                </div>
                <span className="doom-signal-dot h-2 w-2 rounded-full bg-[var(--dt-accent)]" />
              </div>

              {/* Honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(botcheck)}
                onChange={(e) => setBotcheck(e.target.checked ? '1' : '')}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-[var(--dt-muted)]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-3.5 py-2.5 text-sm text-[var(--dt-text)] placeholder:text-[var(--dt-muted)]/70 focus:border-[var(--dt-accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-[var(--dt-muted)]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-3.5 py-2.5 text-sm text-[var(--dt-text)] placeholder:text-[var(--dt-muted)]/70 focus:border-[var(--dt-accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium uppercase tracking-wider text-[var(--dt-muted)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Collaboration, Internship, or Project Inquiry"
                  className="mt-1.5 w-full rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-3.5 py-2.5 text-sm text-[var(--dt-text)] placeholder:text-[var(--dt-muted)]/70 focus:border-[var(--dt-accent)] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium uppercase tracking-wider text-[var(--dt-muted)]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] px-3.5 py-2.5 text-sm text-[var(--dt-text)] placeholder:text-[var(--dt-muted)]/70 focus:border-[var(--dt-accent)] focus:outline-none"
                />
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-sm border px-3.5 py-2.5 text-xs ${
                    status === 'error'
                      ? 'border-[var(--dt-danger)]/50 bg-[var(--dt-danger)]/10 text-[var(--dt-danger)]'
                      : 'border-[var(--dt-accent)]/40 bg-[var(--dt-accent-soft)] text-[var(--dt-accent)]'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="mt-5 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="doom-cta doom-clip-sm inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>

          {/* Direct Channel Cards */}
          <Reveal delayMs={100} className="grid gap-4 lg:col-span-5">
            {/* Email Card */}
            <div className="doom-panel doom-scanlines relative flex flex-col justify-between overflow-hidden rounded-md border p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--dt-accent)]/30 bg-[var(--dt-accent-soft)] text-[var(--dt-accent)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-[var(--dt-text)]">
                    Email
                  </h3>
                  <p className="mt-0.5 break-all font-mono text-xs text-[var(--dt-muted)]">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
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
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="doom-panel doom-scanlines group relative flex items-center justify-between gap-4 overflow-hidden rounded-md border p-5 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--dt-rust)]/35 bg-[var(--dt-rust)]/10 text-[var(--dt-rust)]">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--dt-text)]">
                    LinkedIn
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--dt-muted)]">
                    Academic &amp; developer updates
                  </p>
                </div>
              </div>

              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--dt-accent)]" />
            </a>

            {/* GitHub Card */}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="doom-panel doom-scanlines group relative flex items-center justify-between gap-4 overflow-hidden rounded-md border p-5 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--dt-border)] bg-[var(--dt-bg-alt)] text-[var(--dt-text)]">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--dt-text)]">
                    GitHub
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--dt-muted)]">
                    @{profile.githubUsername}
                  </p>
                </div>
              </div>

              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--dt-accent)]" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
