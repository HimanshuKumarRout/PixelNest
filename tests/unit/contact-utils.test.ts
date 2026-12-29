import { describe, expect, it, vi } from 'vitest';
import { buildMailtoUrl, submitContactForm } from '@/lib/contactService';
import { buildHash, formatIsoDate, formatYearMonth, parseHash } from '@/lib/utils';

describe('utils', () => {
  it('formats YYYY-MM dates and null endDate as Present', () => {
    expect(formatYearMonth('2025-06')).toBe('Jun 2025');
    expect(formatYearMonth(null)).toBe('Present');
    expect(formatIsoDate('2026-02-12')).toBe('Feb 12, 2026');
  });

  it('round-trips deep-linked hashes safely', () => {
    const hash = buildHash('projects', { item: 'port-scanner' });
    expect(hash).toBe('#projects?item=port-scanner');
    expect(parseHash(hash)).toEqual({ tab: 'projects', item: 'port-scanner', post: null });
    expect(parseHash('#unknown-tab')).toEqual({ tab: 'about', item: null, post: null });
  });
});

describe('contactService', () => {
  it('rejects invalid contact inputs with field errors', async () => {
    const res = await submitContactForm({
      name: 'A',
      email: 'not-an-email',
      subject: '',
      message: 'short',
      website: '',
    });
    expect(res.ok).toBe(false);
    expect(res.fieldErrors?.name).toBeDefined();
    expect(res.fieldErrors?.email).toBeDefined();
    expect(res.fieldErrors?.message).toBeDefined();
  });

  it('silently accepts honeypot-filled submissions without calling fetch', async () => {
    const spy = vi.fn();
    const res = await submitContactForm(
      {
        name: 'Bot User',
        email: 'bot@example.com',
        subject: 'Spam',
        message: 'This is an automated spam payload message.',
        website: 'https://spam.invalid',
      },
      spy as unknown as typeof fetch,
    );
    expect(res.ok).toBe(true);
    expect(spy).not.toHaveBeenCalled();
  });

  it('builds a properly encoded mailto fallback URL', () => {
    const url = buildMailtoUrl({
      name: 'Alex',
      email: 'alex@example.com',
      subject: 'Hello & Welcome',
      message: 'Testing line 1\nLine 2',
    });
    expect(url.startsWith('mailto:')).toBe(true);
    expect(url).toContain('subject=Hello%20%26%20Welcome');
    expect(url).toContain('Testing%20line%201');
  });
});
