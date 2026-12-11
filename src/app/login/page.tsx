'use client';
import { useEffect, useState, type FormEvent } from 'react';

import './login.css';

const CONTACT = 'https://www.moreandother.com/contact/';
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
    <div className="bl mo-on-cobalt">
      <header className="top">
        <a href="/" aria-label="Brand Advantage by More & Other, home"><img src="/brand/wordmark-on-cobalt.svg" alt="More &amp; Other" /></a>
        <a className="back" href="/">Back to the homepage</a>
      </header>
      <main className="stage">
        <div className="sheet">
          <div className="form">
            <h1>Sign in to Brand Advantage</h1>
            {state === 'sent' ? (
              <p role="status" className="sent">If that address has access, a sign-in link is on its way. It works once, on this device.</p>
            ) : (
              <>
                <p className="lede">We will email you a link. There is no password.</p>
                <form onSubmit={send}>
                  <label htmlFor="email">Work email</label>
                  <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <button className="mo-btn" type="submit" disabled={state === 'busy'}>{state === 'busy' ? 'Sending' : 'Email me a sign-in link'}</button>
                </form>
              </>
            )}
            {note ? <p role="alert" className="note">{note}</p> : null}
            <p className="small">Brand Advantage is in private beta. <a href={CONTACT}>Request access</a></p>
          </div>
        </div>
      </main>
    </div>
  );
}
