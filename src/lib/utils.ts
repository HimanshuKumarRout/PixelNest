export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function formatYearMonth(ym: string | null): string {
  if (!ym) return 'Present';
  const [yearStr, monthStr] = ym.split('-');
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  if (!Number.isFinite(year) || !Number.isFinite(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    return ym;
  }
  const date = new Date(Date.UTC(year, monthIndex, 1));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatIsoDate(iso: string): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return iso;
  const [y, m, d] = parts;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const clean = relativePath.replace(/^\/+/, '');
  return `${normalizedBase}${clean}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export type TabId = 'about' | 'resume' | 'projects' | 'writing' | 'contact';

const VALID_TABS: readonly TabId[] = ['about', 'resume', 'projects', 'writing', 'contact'];

export interface ParsedHash {
  tab: TabId;
  item: string | null;
  post: string | null;
}

export function parseHash(hash: string): ParsedHash {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { tab: 'about', item: null, post: null };
  }
  const [tabRaw, queryRaw] = cleaned.split('?');
  const candidate = tabRaw.toLowerCase();
  const tab: TabId = (VALID_TABS as readonly string[]).includes(candidate)
    ? (candidate as TabId)
    : 'about';
  const params = new URLSearchParams(queryRaw || '');
  return {
    tab,
    item: params.get('item'),
    post: params.get('post'),
  };
}

export function buildHash(tab: TabId, opts?: { item?: string | null; post?: string | null }): string {
  const params = new URLSearchParams();
  if (tab === 'projects' && opts?.item) params.set('item', opts.item);
  if (tab === 'writing' && opts?.post) params.set('post', opts.post);
  const qs = params.toString();
  return qs ? `#${tab}?${qs}` : `#${tab}`;
}
