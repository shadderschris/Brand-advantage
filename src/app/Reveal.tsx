'use client';
import { useEffect } from 'react';

/* Sections below the fold rise 14px and fade in as they arrive (.7s). Anything already on screen is left alone,
   and nothing is hidden unless this script runs, so the page reads fine without it. */
export default function Reveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]'));
    const vh = window.innerHeight;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('rv-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => { if (el.getBoundingClientRect().top > vh * 0.9) { el.classList.add('rv'); io.observe(el); } });
    return () => io.disconnect();
  }, []);
  return null;
}
