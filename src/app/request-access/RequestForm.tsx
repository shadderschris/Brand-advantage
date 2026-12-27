'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import { boardAt } from '../../lib/hinge';
import { checkRequest, requestId, type Field } from '../../lib/access';
import { Foot, Head } from '../Chrome';
import { PRIVACY } from '../links';
import '../login/login.css';
import './request.css';

const TRI = boardAt(0), COLOURS = ['#F2B233', '#EFE6D6', '#E8613A', '#F0A7A1'];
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
      <label htmlFor={'ra-' + name}>{label}</label>
      <input id={'ra-' + name} name={name} aria-invalid={errs[name] ? true : undefined} aria-describedby={errs[name] ? 'e-' + name : undefined} {...props} />
      {errs[name] ? <p className="er" id={'e-' + name}>{errs[name]}</p> : null}
    </div>
  );

  return (
    <>
      <Head />
      <div className="bl ra g-cob">
        <main className="wrap">
          <div className="say">
            <svg viewBox="-500 -578 1000 867" aria-hidden="true">{TRI.map((Q, i) => <polygon key={i} points={Q.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')} fill={COLOURS[i]} />)}</svg>
            <h1 ref={done} tabIndex={-1}>{sent ? 'We have your request' : 'Request access to Brand Advantage'}</h1>
          </div>
          <div className="form">
            {sent ? (
              <div role="status">
                <p className="sent">Thank you, {sent.name}. We’ll be in touch at {sent.email} about access for {sent.brand}.</p>
                <p className="small"><a href="/">Back to Brand Advantage</a></p>
              </div>
            ) : (
              <>
                <p className="lede">Tell us which brand you’d like to look at and what you need to decide. We’ll be in touch about access.</p>
                <form ref={form} onSubmit={send} onChange={clear} noValidate>
                  <div className="fg">
                    {input('name', 'Your name', { type: 'text', autoComplete: 'name', required: true })}
                    {input('email', 'Work email', { type: 'email', autoComplete: 'email', required: true })}
                    {input('brand', 'Brand to look at', { type: 'text', autoComplete: 'organization', required: true })}
                    {input('website', 'Its website', { type: 'text', inputMode: 'url', autoComplete: 'url', autoCapitalize: 'none', placeholder: 'company.com', required: true })}
                    <div className="fd full">
                      <label htmlFor="ra-decision">What do you need to decide?</label>
                      <select id="ra-decision" name="decision" defaultValue="" required aria-invalid={errs.decision ? true : undefined} aria-describedby={errs.decision ? 'e-decision' : undefined}>
                        <option value="" disabled>Choose one</option>
                        {DECISIONS.map((d) => <option key={d}>{d}</option>)}
                      </select>
                      {errs.decision ? <p className="er" id="e-decision">{errs.decision}</p> : null}
                    </div>
                    <div className="fd full">
                      <label htmlFor="ra-competitors">Who do you lose customers to? <i>Optional</i></label>
                      <input id="ra-competitors" name="competitors" type="text" autoComplete="off" />
                    </div>
                  </div>
                  <input className="hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <button className="btn" type="submit" disabled={state === 'busy'}>{state === 'busy' ? 'Sending' : 'Request access'}</button>
                </form>
                {state === 'failed' ? <p role="alert" className="note">Sorry, your request didn’t send, and nothing has reached us. Please try again in a moment.</p> : null}
                <p className="small">We’ll only use these details to respond to your request. See our <a href={PRIVACY}>privacy policy</a>. Already have access? <a href="/login">Sign in</a></p>
              </>
            )}
          </div>
        </main>
      </div>
      <Foot />
    </>
  );
}
