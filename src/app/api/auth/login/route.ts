import { deny, json, readBody, sameOrigin, supabaseServer } from '@/lib/auth';
import { configured, emailAllowed } from '@/lib/env';

export const dynamic = 'force-dynamic';

/** Sends a sign-in link. The reply is the same whether or not the address has access. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return deny(403, 'forbidden', 'This request was not accepted.');
  if (!configured()) return deny(503, 'not_configured', 'Sign-in is not set up yet.');
  const body = await readBody(req); if (!body.ok) return body.res;
  const email = String((body.value as { email?: unknown })?.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254) return deny(400, 'bad_email', 'Enter a valid email address.');
  if (emailAllowed(email)) {
    const db = await supabaseServer();
    const { error } = await db.auth.signInWithOtp({ email, options: { emailRedirectTo: new URL('/auth/callback', req.url).toString() } });
    if (error) { console.error('[login]', error.message); if (error.status === 429) return deny(429, 'rate_limited', 'Too many attempts. Wait a minute and try again.'); }
  }
  return json({ ok: true });
}
