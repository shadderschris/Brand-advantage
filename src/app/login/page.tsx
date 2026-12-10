'use client';
import { useEffect, useState, type FormEvent } from 'react';

const ink = '#16133A', cream = '#FFF6EC', cobalt = '#3341FF', line = '#E6DCCD';
const NOTES: Record<string, string> = {
  link: 'That sign-in link has expired or was already used. Ask for a new one.',
  access: 'That address does not have access yet.',
  setup: 'Sign-in is not set up yet.',
};

export default function Login() {
  const [email, setEmail] = useState(''), [state, setState] = useState<'idle' | 'busy' | 'sent'>('idle'), [note, setNote] = useState('');
  useEffect(() => { const e = new URLSearchParams(window.location.search).get('e'); if (e && NOTES[e]) setNote(NOTES[e]); }, []);
  async function send(ev: FormEvent) {
    ev.preventDefault(); setState('busy'); setNote('');
    try {
      const r = await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', 'x-ba-request': '1' }, body: JSON.stringify({ email }) });
      if (r.ok) return setState('sent');
      const j = await r.json().catch(() => null); setNote(j?.message || 'That did not work. Try again.');
    } catch { setNote('That did not work. Check your connection and try again.'); }
    setState('idle');
  }
  return (
    <main style={{ minHeight: '100vh', background: cream, color: ink, fontFamily: '"Schibsted Grotesk", system-ui, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <style>{'@font-face{font-family:"Schibsted Grotesk";src:url(/fonts/SchibstedGrotesk.woff2) format("woff2");font-weight:400 900;font-display:swap}'}</style>
      <div style={{ width: '100%', maxWidth: 420, background: '#fff', boxShadow: `inset 0 0 0 1px ${line}`, padding: 32 }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 700, letterSpacing: '0.04em' }}>More &amp; Other</p>
        <h1 style={{ margin: '8px 0 16px', fontSize: 32, lineHeight: 1.1, letterSpacing: '-0.02em' }}>Brand Advantage</h1>
        {state === 'sent' ? (
          <p role="status" style={{ lineHeight: 1.5 }}>If that address has access, a sign-in link is on its way. It works once, on this device.</p>
        ) : (
          <form onSubmit={send}>
            <label htmlFor="email" style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Work email</label>
            <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', font: 'inherit', border: `1px solid ${ink}`, borderRadius: 0, marginBottom: 16 }} />
            <button type="submit" disabled={state === 'busy'} style={{ width: '100%', padding: '14px 18px', font: 'inherit', fontWeight: 700, color: '#fff', background: state === 'busy' ? ink : cobalt, border: 0, borderRadius: 0, cursor: 'pointer' }}>
              {state === 'busy' ? 'Sending' : 'Email me a sign-in link'}
            </button>
          </form>
        )}
        {note ? <p role="alert" style={{ marginBottom: 0, lineHeight: 1.5 }}>{note}</p> : null}
      </div>
    </main>
  );
}
