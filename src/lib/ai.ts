import Anthropic from '@anthropic-ai/sdk';
import { env } from './env';

export type AiImage = { mediaType: string; data: string };
export type AiResult = { text: string; truncated: boolean; value?: unknown };
export class AiError extends Error { constructor(public code: string, public status: number, public reason?: string) { super(code); } }

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'] as const;
type ImageType = (typeof IMAGE_TYPES)[number];
export const MAX_INPUT = 300_000;

/** Pulls the first JSON value out of a reply, tolerating code fences and surrounding prose. */
export function extractJson(text: string): unknown {
  const t = text.replace(/```(?:json)?/gi, '').trim();
  try { return JSON.parse(t); } catch { /* look inside */ }
  const starts = [t.indexOf('{'), t.indexOf('[')].filter((i) => i >= 0);
  if (!starts.length) throw new AiError('invalid_json', 502);
  const a = Math.min(...starts), b = Math.max(t.lastIndexOf('}'), t.lastIndexOf(']'));
  if (b <= a) throw new AiError('invalid_json', 502);
  try { return JSON.parse(t.slice(a, b + 1)); } catch { throw new AiError('invalid_json', 502); }
}

export async function ask(input: string, wantJson: boolean, images: AiImage[]): Promise<AiResult> {
  if (!env.anthropicKey) throw new AiError('not_granted', 503);
  const client = new Anthropic({ apiKey: env.anthropicKey });
  const content: Anthropic.ContentBlockParam[] = images.slice(0, 4).filter((i) => (IMAGE_TYPES as readonly string[]).includes(i.mediaType)).map((i) => ({
    type: 'image' as const, source: { type: 'base64' as const, media_type: i.mediaType as ImageType, data: i.data },
  }));
  content.push({ type: 'text', text: input });
  let msg: Anthropic.Message;
  try {
    msg = await client.messages.create({ model: env.model, max_tokens: 8000, messages: [{ role: 'user', content }] });
  } catch (e) {
    const status = (e as { status?: number }).status;
    console.error('[ai]', status, (e as Error).message);
    if (status === 429 || status === 529) throw new AiError('rate_limited', 429);
    throw new AiError('failed', 502);
  }
  if ((msg.stop_reason as string) === 'refusal') throw new AiError('refused', 422);
  const text = msg.content.map((b) => (b.type === 'text' ? b.text : '')).join('').trim();
  const truncated = msg.stop_reason === 'max_tokens';
  if (!wantJson) return { text, truncated };
  if (truncated) throw new AiError('invalid_json', 502);
  return { text, truncated, value: extractJson(text) };
}
