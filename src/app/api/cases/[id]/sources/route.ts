import { deny, guarded, ID, json } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const GET = (req: Request, { params }: { params: Promise<{ id: string }> }) => guarded(req, false, async (ctx) => {
  const { id } = await params;
  if (!ID.test(id)) return deny(400, 'bad_id', 'The request was not valid.');
  return json(await ctx.store.listSources(id));
});
