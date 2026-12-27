import { NextResponse } from 'next/server';
import { getCtx } from '@/lib/auth';
import { configured, env } from '@/lib/env';
import { SHIM } from '@/lib/shim';
import { CLIENT_HTML } from '@/generated/clientHtml';

export const dynamic = 'force-dynamic';

const page = (title: string, body: string, status: number) => new NextResponse(
  `<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><link rel="icon" href="/brand/favicon.svg"><style>@font-face{font-family:Epilogue;src:url(/fonts/Epilogue.woff2) format("woff2");font-weight:100 900}body{margin:0;min-height:100vh;box-sizing:border-box;padding:clamp(28px,8vw,120px) clamp(20px,5vw,72px);background:#1D2CC4;color:#EFE6D6;font:400 1.3rem/1.4 Epilogue,system-ui,sans-serif}h1{margin:0 0 24px;font-size:clamp(2.6rem,1.1rem + 4.7vw,5.8rem);font-weight:500;line-height:.96;letter-spacing:-.045em;max-width:10em}p{margin:0;max-width:30em}</style><body><h1>${title}</h1><p>${body}</p></body></html>`,
  { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });

/** The app itself. Only ever sent to someone who is signed in and on the access list. */
export async function GET(req: Request) {
  if (!env.devNoAuth && !configured()) return page('Brand Advantage is not set up yet', 'The database connection has not been configured. See the README for the steps.', 503);
  let ctx;
  try { ctx = await getCtx(); } catch (e) { console.error('[app]', e); return page('Something went wrong', 'The workspace could not be opened. Try again in a moment.', 500); }
  if (!ctx) return NextResponse.redirect(new URL('/login', req.url));
  const nonce = Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString('base64');
  // "<" is escaped so nothing in the boot data can close the script element.
  const boot = 'window.BA_BOOT=' + JSON.stringify({ uid: ctx.userId, email: ctx.email, ai: !!env.anthropicKey, dev: env.devNoAuth }).replace(/</g, '\\u003c') + ';' + SHIM;
  const html = CLIENT_HTML.replace('__NONCE__', () => ` nonce="${nonce}"`).replace('__BOOT__', () => boot);
  const csp = [
    "default-src 'self'", `script-src 'nonce-${nonce}' https://cdnjs.cloudflare.com`, "style-src 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self' data:",
    "connect-src 'self' https://cdnjs.cloudflare.com", "worker-src 'self' blob: https://cdnjs.cloudflare.com", "frame-ancestors 'none'", "base-uri 'none'", "form-action 'self'", "object-src 'none'",
  ].join('; ');
  return new NextResponse(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Security-Policy': csp } });
}
