'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import { checkRequest, requestId, type Field } from '../../lib/access';
import Pieces from '../Pieces';
import { Foot, Head, Lines } from '../Chrome';
import { PRIVACY } from '../links';

/** The studio's form service. The subject line and topic keep these apart from studio enquiries. */
const ENDPOINT = 'https://formspree.io/f/mjyrgrwp';
/** The same decisions an investigation can start from in the workspace. */
const DECISIONS = ['Rebrand or refresh', 'Losing ground to competitors', 'New campaign or agency brief', 'Growth or a new audience', 'Going to market', 'New product, service or market', 'Where to spend the budget', 'Something else'];

export default function RequestForm() {
  const [errs, setErrs] = useState<Partial<Record<Field, string>>>({}), [state, setState] = useState<'idle' | 'busy' | 'failed'>('idle');
  const [sent, setSent] = useState<{ name: string; brand: string; email: string } | null>(null);
  const form = useRef<HTMLFormElement>(null), done = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (sent) { window.scrollTo(0, 0); done.current?.focus({ preventScroll: true }); } }, [sent]);

  async function send(ev: FormEvent) {
    ev.preventDefault();
    const fd = new FormData(form.current!), { values: v, errors } = checkRequest(Object.fromEntries(fd) as Record<string, string>);
    setErrs(errors);
    const bad = Object.keys(errors)[0];
    if (bad) { setState('idle'); return document.getElementById('ra-' + bad)?.focus(); }
    if (fd.get('_gotcha')) return;
    setState('busy');
    const id = requestId();
    fd.set('website', v.website);
    fd.append('topic', 'Brand Advantage access'); fd.append('request_id', id);
    fd.append('_subject', `Brand Advantage access request ${id}: ${v.brand}`);
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error('send');
      setState('idle'); setSent({ name: v.name, brand: v.brand, email: v.email });
    } catch { setState('failed'); }
  }

  /** A field's error goes as soon as it is changed. */
  function clear(ev: FormEvent) {
    const k = (ev.target as HTMLInputElement).name as Field;
    if (errs[k]) setErrs(({ [k]: _, ...rest }) => rest);
  }

  const input = (name: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="fd">
      <label className="l" htmlFor={'ra-' + name}>{label}</label>
      <input id={'ra-' + name} name={name} aria-invalid={errs[name] ? true : undefined} aria-describedby={errs[name] ? 'e-' + name : undefined} {...props} />
      {errs[name] ? <span className="er" id={'e-' + name}>{errs[name]}</span> : null}
    </div>
  );

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Head />
      <main id="main" className="sm">
        <section className="talk ra g-cob"><div className="wrap">
          <h1 ref={done} tabIndex={-1}>{sent ? <Lines of={['We have', 'your request']} /> : <Lines of={['Request access to', 'Brand Advantage']} />}</h1>
          <p className="lead">{sent ? 'Thank you for telling us what you need to decide.' : 'Tell us which brand you’d like to look at and what you need to decide. We’ll be in touch about access.'}</p>
        </div><Pieces to={.42} cls="big" /></section>
        <section className="write g-bone"><div className="wrap">
          {sent ? (
            <div role="status">
              <h2 className="cd-h">Thank you, {sent.name}</h2>
              <p className="sent">We’ll be in touch at {sent.email} about access for {sent.brand}.</p>
              <div className="acts"><a className="btn" href="/">Back to Brand Advantage</a></div>
            </div>
          ) : (
            <form className="fm" ref={form} onSubmit={send} onChange={clear} noValidate>
              <div className="lines">
                {input('name', 'Your name', { type: 'text', autoComplete: 'name', required: true })}
                {input('email', 'Work email', { type: 'email', autoComplete: 'email', required: true })}
                {input('brand', 'Brand to look at', { type: 'text', autoComplete: 'organization', required: true })}
                {input('website', 'Its website', { type: 'text', inputMode: 'url', autoComplete: 'url', autoCapitalize: 'none', placeholder: 'company.com', required: true })}
                <div className="fd">
                  <label className="l" htmlFor="ra-decision">What do you need to decide?</label>
                  <select id="ra-decision" name="decision" defaultValue="" required aria-invalid={errs.decision ? true : undefined} aria-describedby={errs.decision ? 'e-decision' : undefined}>
                    <option value="" disabled>Choose one</option>
                    {DECISIONS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                  {errs.decision ? <span className="er" id="e-decision">{errs.decision}</span> : null}
                </div>
                <div className="fd">
                  <label className="l" htmlFor="ra-competitors">Who do you lose customers to? <i>(optional)</i></label>
                  <input id="ra-competitors" name="competitors" type="text" autoComplete="off" />
                </div>
              </div>
              <input className="hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="fin">
                <div className="direct"><p>Already have access?</p><a href="/login">Sign in</a></div>
                <div className="go1">
                  <button className="btn" type="submit" disabled={state === 'busy'}>{state === 'busy' ? 'Sending' : 'Request access'}</button>
                  {state === 'failed' ? <p role="alert" className="out err">Sorry, your request didn’t send, and nothing has reached us. Please try again in a moment.</p> : null}
                  <p className="small">Brand Advantage is in private beta.</p>
                  <p className="small">We’ll only use these details to respond to your request. See our <a href={PRIVACY}>privacy policy</a>.</p>
                </div>
              </div>
            </form>
          )}
        </div></section>
      </main>
      <Foot />
    </>
  );
}
