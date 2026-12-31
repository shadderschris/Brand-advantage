'use client';
import { useEffect } from 'react';
import { footerHTML, headerHTML, wireChrome } from '../chrome/site.mjs';

/** `over` lets a page's opening colour run up behind the header. */
export function Head({ over }: { over?: boolean }) {
  useEffect(() => wireChrome(), []);
  return <div className="hd-w" dangerouslySetInnerHTML={{ __html: headerHTML('on-cob' + (over ? ' over' : '')) }} />;
}

export function Foot() {
  return <div dangerouslySetInnerHTML={{ __html: footerHTML() }} />;
}

/** Headline lines set by hand, so they fall the same way in every browser. The last two words stay together. */
export function Lines({ of }: { of: string[] }) {
  return <>{of.map((l, i) => <span key={l}><span className="ln">{i === of.length - 1 ? l.replace(/ (\S+)$/, '\u00a0$1') : l}</span>{' '}</span>)}</>;
}
