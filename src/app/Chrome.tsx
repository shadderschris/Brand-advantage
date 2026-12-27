'use client';
import { useEffect } from 'react';
import { footerHTML, headerHTML, wireChrome } from '../chrome/site.mjs';

export function Head({ over }: { over?: boolean }) {
  useEffect(() => wireChrome(), []);
  return <div className="hd-w" dangerouslySetInnerHTML={{ __html: headerHTML('hd--cob' + (over ? ' hd--over' : '')) }} />;
}

export function Foot() {
  return <div dangerouslySetInnerHTML={{ __html: footerHTML() }} />;
}
