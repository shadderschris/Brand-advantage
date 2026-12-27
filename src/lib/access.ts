/** Checks a request for access before it is sent. Field order is the order errors are reported in. */
export type Field = 'name' | 'email' | 'brand' | 'website' | 'decision';
const PERSONAL = /^(gmail|googlemail|yahoo|ymail|rocketmail|hotmail|outlook|live|msn|icloud|me|mac|aol|proton|protonmail|pm|gmx|mail|yandex|zoho|btinternet|sky|virginmedia|talktalk|blueyonder|ntlworld|fastmail|hey)\.[a-z.]+$/;

export function siteAddress(raw: string): string {
  const v = raw.trim();
  if (!v) return '';
  try { const u = new URL(/^https?:\/\//i.test(v) ? v : 'https://' + v); return /\.[a-z]{2,}$/i.test(u.hostname) ? u.href : ''; } catch { return ''; }
}

export function checkRequest(raw: Record<string, string>) {
  const t = (k: Field) => String(raw[k] || '').trim();
  const values: Record<Field, string> = { name: t('name'), email: t('email'), brand: t('brand'), website: siteAddress(t('website')), decision: t('decision') };
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name) errors.name = 'Please add your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = 'Please check your email address.';
  else if (PERSONAL.test(values.email.split('@').pop()!.toLowerCase())) errors.email = 'Please use your work email address.';
  if (!values.brand) errors.brand = 'Please add the brand.';
  if (!values.website) errors.website = 'Please add a website, for example company.com.';
  if (!values.decision) errors.decision = 'Please choose one.';
  return { values, errors };
}

export function requestId(now = new Date()): string {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', p = (n: number) => String(n).padStart(2, '0');
  return `BAA-${p(now.getFullYear() % 100)}${p(now.getMonth() + 1)}${p(now.getDate())}-${Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => a[b % a.length]).join('')}`;
}
