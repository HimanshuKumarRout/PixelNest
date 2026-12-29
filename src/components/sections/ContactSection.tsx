import { useState, type FormEvent } from 'react';
import { Check, Copy, Loader2, Mail, MapPin, Send, ShieldCheck } from 'lucide-react';
import { getActiveContactProvider, submitContactForm } from '@/lib/contactService';
import type { ContactFormInput, Profile } from '@/lib/schemas';
import { copyToClipboard } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface ContactSectionProps {
  profile: Profile;
  onNotify: (text: string, tone?: 'success' | 'error') => void;
}

export function ContactSection({ profile, onNotify }: ContactSectionProps) {
  const provider = getActiveContactProvider();
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    tone: 'success' | 'error';
    text: string;
    mailtoUrl?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(profile.email);
    if (ok) {
      setCopied(true);
      onNotify('Email copied to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus(null);
    setErrors({});

    const result = await submitContactForm(form);
    setSubmitting(false);

    if (!result.ok) {
      if (result.fieldErrors) setErrors(result.fieldErrors);
      setStatus({ tone: 'error', text: result.message, mailtoUrl: result.mailtoUrl });
      return;
    }

    setStatus({ tone: 'success', text: result.message, mailtoUrl: result.mailtoUrl });
    onNotify(result.provider === 'mailto' ? 'Draft ready to send!' : 'Message sent!');

    if (result.provider === 'mailto' && result.mailtoUrl) {
      window.location.href = result.mailtoUrl;
    } else {
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-white/10 pb-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          05 // Connect
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Let&apos;s Build or Secure Something
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Open to internships, cybersecurity learning collaborations, and full-stack software
          projects.
        </p>
      </div>

      {/* Stylized Privacy-First Radar Location Card (no heavy tracking iframe) */}
      <div className="glass-card relative overflow-hidden p-6">
        <svg
          viewBox="0 0 800 180"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            {Array.from({ length: 16 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 55} y1="0" x2={i * 55} y2="180" />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 42} x2="800" y2={i * 42} />
            ))}
          </g>
          <circle cx="650" cy="90" r="68" stroke="var(--accent-primary)" strokeOpacity="0.28" fill="none" />
          <circle cx="650" cy="90" r="42" stroke="var(--accent-secondary)" strokeOpacity="0.35" fill="none" />
          <circle cx="650" cy="90" r="7" fill="var(--accent-primary)" />
        </svg>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--accent-primary)]" />
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                {profile.location}
              </span>
              <Badge tone="success">{profile.availability.label}</Badge>
            </div>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Timezone: {profile.timezone} (UTC+05:30) · Remote friendly worldwide
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/30 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-[var(--accent-primary)]" />}
              {copied ? 'Copied' : profile.email}
            </button>
          </div>
        </div>
      </div>

      {/* Validated Contact Form */}
      <form onSubmit={handleSubmit} noValidate className="glass-card space-y-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Send a Message</h2>
          <Badge tone="neutral" className="font-mono">
            <ShieldCheck className="h-3 w-3 text-[var(--accent-primary)]" />
            Mode: {provider}
          </Badge>
        </div>

        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave blank</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
              Full Name <span className="text-[var(--accent-primary)]">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'err-name' : undefined}
              placeholder="Alex Rivera"
              className="w-full rounded-xl border border-white/10 bg-[#0d1016] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent-primary)] focus:outline-none"
            />
            {errors.name && (
              <p id="err-name" className="mt-1 text-xs text-rose-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
              Email Address <span className="text-[var(--accent-primary)]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-email' : undefined}
              placeholder="you@domain.com"
              className="w-full rounded-xl border border-white/10 bg-[#0d1016] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent-primary)] focus:outline-none"
            />
            {errors.email && (
              <p id="err-email" className="mt-1 text-xs text-rose-400">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={form.subject}
            onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            placeholder="Internship / Collaboration / Feedback"
            className="w-full rounded-xl border border-white/10 bg-[#0d1016] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Message <span className="text-[var(--accent-primary)]">*</span>
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'err-message' : undefined}
            placeholder="Tell me a little about the role, project, or idea..."
            className="w-full resize-y rounded-xl border border-white/10 bg-[#0d1016] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent-primary)] focus:outline-none"
          />
          {errors.message && (
            <p id="err-message" className="mt-1 text-xs text-rose-400">
              {errors.message}
            </p>
          )}
        </div>

        {status && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm ${
              status.tone === 'success'
                ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                : 'border-rose-400/30 bg-rose-400/10 text-rose-200'
            }`}
          >
            <p>{status.text}</p>
            {status.mailtoUrl && (
              <a
                href={status.mailtoUrl}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4"
              >
                <Mail className="h-3.5 w-3.5" />
                Open in Mail App
              </a>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-[var(--text-muted)]">
            {provider === 'mailto'
              ? 'Zero-backend mode: opens your email app with message pre-filled.'
              : 'Messages are validated client-side with built-in honeypot filtering.'}
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="accent-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {submitting ? 'Sending…' : provider === 'mailto' ? 'Compose Email' : 'Send Message'}
          </button>
        </div>
      </form>
    </div>
  );
}
