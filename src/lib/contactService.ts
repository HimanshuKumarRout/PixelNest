import { profile } from '@/data';
import { ContactFormSchema, type ContactFormInput } from './schemas';

export type ContactProvider = 'mailto' | 'formspree' | 'web3forms';

export interface ContactSubmitResult {
  ok: boolean;
  provider: ContactProvider;
  message: string;
  mailtoUrl?: string;
  fieldErrors?: Partial<Record<keyof ContactFormInput, string>>;
}

export function getActiveContactProvider(): ContactProvider {
  const raw = (import.meta.env.VITE_CONTACT_PROVIDER || 'mailto').toLowerCase();
  if (raw === 'formspree' && import.meta.env.VITE_FORMSPREE_ENDPOINT) return 'formspree';
  if (raw === 'web3forms' && import.meta.env.VITE_WEB3FORMS_ACCESS_KEY) return 'web3forms';
  return 'mailto';
}

export function buildMailtoUrl(input: Pick<ContactFormInput, 'name' | 'email' | 'subject' | 'message'>): string {
  const subject = input.subject?.trim() || `Portfolio Inquiry from ${input.name}`;
  const body = `Hi ${profile.fullName},\n\n${input.message}\n\n— ${input.name}\n${input.email}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitContactForm(
  raw: ContactFormInput,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactSubmitResult> {
  const parsed = ContactFormSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactFormInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactFormInput | undefined;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      ok: false,
      provider: getActiveContactProvider(),
      message: 'Please fix the highlighted fields before sending.',
      fieldErrors,
    };
  }

  // Silent honeypot bypass for automated spam bots
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return {
      ok: true,
      provider: getActiveContactProvider(),
      message: 'Thanks! Your message has been queued.',
    };
  }

  const provider = getActiveContactProvider();
  const mailtoUrl = buildMailtoUrl(parsed.data);

  if (provider === 'mailto') {
    return {
      ok: true,
      provider: 'mailto',
      mailtoUrl,
      message: 'Message ready! Opening your email client (or copy the email below).',
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    if (provider === 'formspree') {
      const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string;
      const res = await fetchImpl(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject || 'Portfolio Inquiry',
          message: parsed.data.message,
        }),
        signal: controller.signal,
      });
      if (!res.ok) {
        return {
          ok: false,
          provider,
          mailtoUrl,
          message: 'Could not reach the mail relay right now. Use the direct email link below.',
        };
      }
      return {
        ok: true,
        provider,
        message: 'Thanks for reaching out! Your message has been sent.',
      };
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string;
    const res = await fetchImpl('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject || 'Portfolio Inquiry',
        message: parsed.data.message,
        botcheck: false,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      return {
        ok: false,
        provider,
        mailtoUrl,
        message: 'Delivery failed temporarily. Please use the direct email link below.',
      };
    }
    return {
      ok: true,
      provider,
      message: 'Thanks for reaching out! Your message has been sent.',
    };
  } catch {
    return {
      ok: false,
      provider,
      mailtoUrl,
      message: 'Network error while sending. You can send directly with the email link below.',
    };
  } finally {
    clearTimeout(timer);
  }
}
