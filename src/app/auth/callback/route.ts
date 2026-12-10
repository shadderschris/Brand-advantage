import { NextResponse } from 'next/server';
import type { EmailOtpType } from '@supabase/supabase-js';
import { supabaseServer } from '@/lib/auth';
import { configured, emailAllowed } from '@/lib/env';

export const dynamic = 'force-dynamic';

/** Where the emailed sign-in link lands. Completes sign-in, then checks the access list again. */
export async function GET(req: Request) {
  const url = new URL(req.url), back = (e: string) => NextResponse.redirect(new URL('/login?e=' + e, req.url));
  if (!configured()) return back('setup');
  const db = await supabaseServer();
  const code = url.searchParams.get('code'), hash = url.searchParams.get('token_hash'), type = url.searchParams.get('type') as EmailOtpType | null;
  const res = code ? await db.auth.exchangeCodeForSession(code) : hash && type ? await db.auth.verifyOtp({ token_hash: hash, type }) : null;
  if (!res || res.error) return back('link');
  const { data } = await db.auth.getUser();
  if (!emailAllowed(data.user?.email)) { await db.auth.signOut(); return back('access'); }
  return NextResponse.redirect(new URL('/app', req.url));
}
