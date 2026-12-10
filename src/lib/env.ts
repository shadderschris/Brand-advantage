const list = (v?: string) => (v || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);

export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  supabaseAnon: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  allowed: list(process.env.BA_ALLOWED_EMAILS),
  anthropicKey: process.env.ANTHROPIC_API_KEY || '',
  model: process.env.BA_MODEL || 'claude-sonnet-5-5',
  dailyCalls: Math.max(1, parseInt(process.env.BA_DAILY_AI_CALLS || '200', 10) || 200),
  /** Local development only: no sign-in, nothing saved to a database. Never honoured in production. */
  devNoAuth: process.env.NODE_ENV !== 'production' && process.env.BA_DEV_NO_AUTH === '1',
};
export const configured = () => !!(env.supabaseUrl && env.supabaseAnon);
/** Access is closed by default: an email must be on the list. */
export const emailAllowed = (email?: string | null) => !!email && env.allowed.includes(email.trim().toLowerCase());
