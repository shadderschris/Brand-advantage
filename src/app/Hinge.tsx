'use client';
import { useEffect, useRef, useState } from 'react';
import { boardAt, easeInOut } from '../lib/hinge';

/* On the orange field the third piece is cobalt, as in the studio's own hero. */
const COLOURS = ['#F2B233', '#EFE6D6', '#1D2CC4', '#F0A7A1'];

const pts = (Q: number[][]) => Q.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

/* The square (More) turns on its hinges into the triangle (Other), once, then rests on the floor of the hero.
   Click it to turn it back. With reduced motion the triangle is drawn straight away. */
export default function Hinge({ className }: { className?: string }) {
  const [t, setT] = useState(1);
  const cur = useRef(1), raf = useRef(0);
  const go = (to: number, ms: number, delay = 0) => {
    cancelAnimationFrame(raf.current);
    const from = cur.current;
    const start = performance.now() + delay;
    const step = (now: number) => {
      const k = now < start ? 0 : Math.min(1, (now - start) / ms);
      cur.current = from + (to - from) * easeInOut(k);
      setT(cur.current);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cur.current = 0; setT(0); return; }
    go(0, 1800, 700);
    return () => cancelAnimationFrame(raf.current);
  }, []);
  const flip = () => go(cur.current < 0.5 ? 1 : 0, 1800);
  return (
    <svg className={className} viewBox="-500 -578 1000 867" role="img" aria-label="The four pieces of the More &amp; Other mark, turning from a square into a triangle" onClick={flip} style={{ cursor: 'pointer', overflow: 'visible' }}>
      {boardAt(t).map((Q, i) => <polygon key={i} points={pts(Q)} fill={COLOURS[i]} />)}
    </svg>
  );
}
