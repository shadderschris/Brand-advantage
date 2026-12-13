'use client';
import { useEffect, useRef, useState } from 'react';
import { boardAt, easeInOut, PIECE_COLOURS } from '../lib/hinge';

const pts = (Q: number[][]) => Q.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

/* The signature moment: the board starts open and turns on its hinges to closed, once, then rests.
   Click or press it to turn it back. With reduced motion it is simply drawn open. */
export default function Hinge({ className }: { className?: string }) {
  const [t, setT] = useState(0);
  const cur = useRef(0), raf = useRef(0);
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
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    go(1, 2000, 700);
    return () => cancelAnimationFrame(raf.current);
  }, []);
  const flip = () => go(cur.current < 0.5 ? 1 : 0, 1800);
  return (
    <svg className={className} viewBox="-750 -750 1500 1500" role="img" aria-label="The four pieces of board, turning on their hinges" onClick={flip} style={{ cursor: 'pointer', overflow: 'visible' }}>
      {boardAt(t).map((Q, i) => <polygon key={i} points={pts(Q)} fill={PIECE_COLOURS[i]} stroke="#1D2CC4" strokeWidth={12} strokeLinejoin="round" />)}
    </svg>
  );
}
