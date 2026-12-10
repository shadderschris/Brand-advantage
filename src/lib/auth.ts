import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { configured, emailAllowed, env } from './env';
import { memoryStore, supabaseStore, type Store } from './store';

export type Ctx = { userId: string; email: string; workspaceId: string; store: Store };
export const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
export const deny = (status: number, code: string, message: string) => json({ code, message }, status);

export async function supabaseServer() {
  const jar = await cookies();
  return createServerClient(env.supabaseUrl, env.supabaseAnon, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => { try { list.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch { /* read-only context */ } },
    },
  });
}

/** Who is calling, and which workspace they work in. Returns null when nobody is signed in or allowed. */
export async function getCtx(): Promise<Ctx | null> {
  if (env.devNoAuth) return { userId: 'dev', email: 'dev@localhost', workspaceId: 'dev', store: memoryStore() };
  if (!configured()) return null;
  const db = await supabaseServer();
  const { data, error } = await db.auth.getUser();
  if (error || !data.user || !emailAllowed(data.user.email)) return null;
  const ws = await db.rpc('ensure_workspace');
  if (ws.error || !ws.data) throw new Error('workspace: ' + (ws.error?.message || 'none returned'));
  return { userId: data.user.id, email: data.user.email || '', workspaceId: ws.data as string, store: supabaseStore(db, ws.data as string, data.user.id) };
}

/** Requests that change anything must come from this site's own pages. */
export function sameOrigin(req: Request): boolean {
  if (req.headers.get('x-ba-request') !== '1') return false;
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try { return new URL(origin).host === (req.headers.get('x-forwarded-host') || req.headers.get('host')); } catch { return false; }
}

export const ID = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_BODY = 4_000_000;
export async function readBody(req: Request): Promise<{ ok: true; value: unknown } | { ok: false; res: NextResponse }> {
  const text = await req.text();
  if (text.length > MAX_BODY) return { ok: false, res: deny(413, 'too_large', 'That is too large to save. Remove images or split the evidence.') };
  try { return { ok: true, value: JSON.parse(text) }; } catch { return { ok: false, res: deny(400, 'bad_json', 'The request was not valid.') }; }
}

/** Shared wrapper: signed in, same origin for writes, and errors that never leak detail to the browser. */
export async function guarded(req: Request, write: boolean, fn: (ctx: Ctx) => Promise<NextResponse>): Promise<NextResponse> {
  try {
    if (write && !sameOrigin(req)) return deny(403, 'forbidden', 'This request was not accepted.');
    const ctx = await getCtx();
    if (!ctx) return deny(401, 'signed_out', 'Sign in to continue.');
    return await fn(ctx);
  } catch (e) {
    console.error('[api]', e);
    return deny(500, 'failed', 'Something went wrong. Nothing was changed.');
  }
}
