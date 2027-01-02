'use client';
import { useEffect, useState, type FormEvent } from 'react';

import Pieces from '../Pieces';
import { Foot, Head, Lines } from '../Chrome';
import { ACCESS } from '../links';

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
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Head />
      <main id="main" className="sm">
        <section className="talk in g-cob"><div className="wrap">
          <h1><Lines of={state === 'sent' ? ['Check', 'your inbox'] : ['Sign in to', 'Brand Advantage']} /></h1>
          {state === 'sent' ? (
            <p className="lead" role="status">If that address has access, a sign-in link is on its way. It works once, on this device.</p>
          ) : (
            <>
              <p className="lead">We’ll email you a link to sign in, so there’s no password to remember.</p>
              <form className="fm" onSubmit={send}>
                <div className="fd">
                  <label className="l" htmlFor="email">Work email</label>
                  <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                {note ? <p role="alert" className="out err">{note}</p> : null}
                <button className="btn" type="submit" disabled={state === 'busy'}>{state === 'busy' ? 'Sending' : 'Email me a sign-in link'}</button>
              </form>
            </>
          )}
          <div className="direct"><p>Don’t have access yet?</p><a href={ACCESS}>Request access</a></div>
        </div><Pieces to={.62} cls="big" /></section>
      </main>
      <Foot />
    </>
  );
}
