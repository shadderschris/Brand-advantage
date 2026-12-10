import type { SupabaseClient } from '@supabase/supabase-js';

export type Doc = { id: string; data: unknown };
export interface Store {
  listCases(): Promise<Doc[]>;
  putCase(id: string, data: unknown): Promise<void>;
  deleteCase(id: string): Promise<void>;
  listSources(caseId: string): Promise<Doc[]>;
  putSource(caseId: string, id: string, data: unknown): Promise<void>;
  deleteSource(caseId: string, id: string): Promise<void>;
  aiCallsSince(iso: string): Promise<number>;
  logAi(model: string, inputChars: number, outputChars: number): Promise<void>;
}

const fail = (what: string, e: { message: string } | null) => { if (e) throw new Error(what + ': ' + e.message); };

/** Reads and writes as the signed-in user, so row-level security applies to every call. */
export function supabaseStore(db: SupabaseClient, workspaceId: string, userId: string): Store {
  return {
    async listCases() {
      const { data, error } = await db.from('cases').select('id, data').eq('workspace_id', workspaceId).order('updated_at', { ascending: false });
      fail('list cases', error); return (data || []) as Doc[];
    },
    async putCase(id, data) {
      const { error } = await db.from('cases').upsert({ workspace_id: workspaceId, id, data, updated_at: new Date().toISOString(), updated_by: userId });
      fail('save case', error);
    },
    async deleteCase(id) {
      const a = await db.from('case_sources').delete().eq('workspace_id', workspaceId).eq('case_id', id); fail('delete sources', a.error);
      const b = await db.from('cases').delete().eq('workspace_id', workspaceId).eq('id', id); fail('delete case', b.error);
    },
    async listSources(caseId) {
      const { data, error } = await db.from('case_sources').select('id, data').eq('workspace_id', workspaceId).eq('case_id', caseId).order('id');
      fail('list sources', error); return (data || []) as Doc[];
    },
    async putSource(caseId, id, data) {
      const { error } = await db.from('case_sources').upsert({ workspace_id: workspaceId, case_id: caseId, id, data, updated_at: new Date().toISOString() });
      fail('save source', error);
    },
    async deleteSource(caseId, id) {
      const { error } = await db.from('case_sources').delete().eq('workspace_id', workspaceId).eq('case_id', caseId).eq('id', id);
      fail('delete source', error);
    },
    async aiCallsSince(iso) {
      const { count, error } = await db.from('ai_usage').select('id', { count: 'exact', head: true }).eq('user_id', userId).gte('created_at', iso);
      fail('count usage', error); return count || 0;
    },
    async logAi(model, inputChars, outputChars) {
      const { error } = await db.from('ai_usage').insert({ workspace_id: workspaceId, user_id: userId, model, input_chars: inputChars, output_chars: outputChars });
      fail('log usage', error);
    },
  };
}

/** Local development only. Lives in the server process and is lost on restart. */
const mem = { cases: new Map<string, unknown>(), sources: new Map<string, Map<string, unknown>>(), ai: [] as number[] };
export function memoryStore(): Store {
  return {
    async listCases() { return [...mem.cases].map(([id, data]) => ({ id, data })); },
    async putCase(id, data) { mem.cases.set(id, data); },
    async deleteCase(id) { mem.cases.delete(id); mem.sources.delete(id); },
    async listSources(caseId) { return [...(mem.sources.get(caseId) || new Map())].map(([id, data]) => ({ id, data })); },
    async putSource(caseId, id, data) { if (!mem.sources.has(caseId)) mem.sources.set(caseId, new Map()); mem.sources.get(caseId)!.set(id, data); },
    async deleteSource(caseId, id) { mem.sources.get(caseId)?.delete(id); },
    async aiCallsSince(iso) { const t = Date.parse(iso); return mem.ai.filter((x) => x >= t).length; },
    async logAi() { mem.ai.push(Date.now()); },
  };
}
