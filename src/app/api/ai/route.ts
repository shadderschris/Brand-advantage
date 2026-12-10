import { deny, guarded, json, readBody } from '@/lib/auth';
import { AiError, ask, MAX_INPUT, type AiImage } from '@/lib/ai';
import { env } from '@/lib/env';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export const POST = (req: Request) => guarded(req, true, async (ctx) => {
  const body = await readBody(req); if (!body.ok) return body.res;
  const b = body.value as { input?: unknown; json?: unknown; images?: unknown };
  if (typeof b?.input !== 'string' || !b.input.trim()) return deny(400, 'bad_body', 'The request was not valid.');
  if (b.input.length > MAX_INPUT) return deny(413, 'too_large', 'There is too much evidence to send in one request.');
  const images = (Array.isArray(b.images) ? b.images : []).filter((i): i is AiImage => !!i && typeof i.mediaType === 'string' && typeof i.data === 'string');
  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  if ((await ctx.store.aiCallsSince(since)) >= env.dailyCalls) return json({ code: 'rate_limited', reason: 'usage_limit', message: 'Daily limit reached.' }, 429);
  try {
    const out = await ask(b.input, b.json === true, images);
    await ctx.store.logAi(env.model, b.input.length, out.text.length).catch((e) => console.error('[usage]', e));
    return json(b.json === true ? { value: out.value } : { text: out.text, truncated: out.truncated });
  } catch (e) {
    if (e instanceof AiError) return json({ code: e.code, reason: e.reason, message: 'The AI request did not complete.' }, e.status);
    throw e;
  }
});
