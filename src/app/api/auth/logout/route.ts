import { deny, json, sameOrigin, supabaseServer } from '@/lib/auth';
import { configured } from '@/lib/env';

export const dynamic = 'force-dynamic';
export async function POST(req: Request) {
  if (!sameOrigin(req)) return deny(403, 'forbidden', 'This request was not accepted.');
  if (configured()) { const db = await supabaseServer(); await db.auth.signOut(); }
  return json({ ok: true });
}
