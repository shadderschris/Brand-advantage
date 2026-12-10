import { guarded, json } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const GET = (req: Request) => guarded(req, false, async (ctx) => json(await ctx.store.listCases()));
