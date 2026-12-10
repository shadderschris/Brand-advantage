import { deny, guarded, ID, json, readBody } from '@/lib/auth';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ id: string; sid: string }> };

export const PUT = (req: Request, { params }: P) => guarded(req, true, async (ctx) => {
  const { id, sid } = await params;
  if (!ID.test(id) || !ID.test(sid)) return deny(400, 'bad_id', 'The request was not valid.');
  const body = await readBody(req); if (!body.ok) return body.res;
  if (!body.value || typeof body.value !== 'object' || Array.isArray(body.value)) return deny(400, 'bad_body', 'The request was not valid.');
  await ctx.store.putSource(id, sid, body.value);
  return json({ ok: true });
});

export const DELETE = (req: Request, { params }: P) => guarded(req, true, async (ctx) => {
  const { id, sid } = await params;
  if (!ID.test(id) || !ID.test(sid)) return deny(400, 'bad_id', 'The request was not valid.');
  await ctx.store.deleteSource(id, sid);
  return json({ ok: true });
});
