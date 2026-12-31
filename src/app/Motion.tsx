'use client';
import { useEffect } from 'react';
import { boardAt, easeInOut } from '../lib/hinge';

type Pt = [number, number];
const SIDE = Math.pow(3, 0.25) / 2;
const at = (t: number): Pt[][] => boardAt(t).map((Q) => Q.map((p) => [p[0] / 1000, p[1] / 1000]));
const set = (el: Element, Q: Pt[]) => el.setAttribute('points', Q.map((p) => p[0].toFixed(4) + ',' + p[1].toFixed(4)).join(' '));
const draw = (svg: Element, t: number) => at(t).forEach((Q, i) => set(svg.children[i], Q));
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/** The movement on moreandother.com: the opening folds once, a row of marks gives way to one that opens, and the pieces come together as the steps are read. */
export default function Motion() {
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, off: (() => void)[] = [];
    let live = true;
    const run = (ms: number, step: (k: number) => void) => { let t0: number | null = null; const f = (n: number) => { if (!live) return; if (t0 === null) t0 = n; const x = Math.min(1, (n - t0) / ms); step(easeInOut(x)); if (x < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    const later = (fn: () => void, ms: number) => { const id = setTimeout(fn, ms); off.push(() => clearTimeout(id)); };

    document.querySelectorAll<HTMLElement>('.hero.anim').forEach((H) => {
      const v = H.querySelector<SVGElement>('.pcs')!, a = Number(v.dataset.from), b = Number(v.dataset.to);
      if (still) { draw(v, b); H.classList.add('in'); return; }
      draw(v, a); later(() => { H.classList.add('in'); run(1500, (k) => draw(v, a + (b - a) * k)); }, 350);
    });

    document.querySelectorAll('.same').forEach((v) => {
      if (still || !('IntersectionObserver' in window)) return;
      const g = [...v.querySelectorAll('g')], odd = v.querySelector('.odd')!;
      const lay = (t: number) => {
        let x = 0;
        g.forEach((e) => {
          let w = 1;
          if (e === odd) {
            const st = at(t), X = st.flat().map((p) => p[0]), Y = st.flat().map((p) => p[1]), a = Math.min(...X), b = Math.max(...Y), q = Math.min(1 / SIDE, 1.34 / (b - Math.min(...Y)));
            w = (Math.max(...X) - a) * q;
            st.forEach((Q, i) => set(e.children[i], Q.map((c) => [(c[0] - a) * q, 1.34 + (c[1] - b) * q] as Pt)));
          }
          e.setAttribute('transform', `translate(${x.toFixed(4)} 0)`); x += w + 0.2;
        });
      };
      v.classList.add('wait'); lay(1);
      const io = new IntersectionObserver((e) => { if (!e[0].isIntersecting) return; io.disconnect(); later(() => { v.classList.remove('wait'); later(() => run(1700, (k) => lay(1 - k)), 650); }, 350); }, { threshold: 0.9 });
      io.observe(v); off.push(() => io.disconnect());
    });

    const walk = document.querySelector('.walk');
    if (walk) {
      const v = walk.querySelector('.pcs')!, steps = [...walk.querySelectorAll('.steps li')], fills = ['var(--saf)', 'var(--cob)', 'var(--per)', 'var(--ros)'];
      let goal = 0, now = 0, raf = 0, last = 0;
      const aim = () => {
        const H = innerHeight, n = steps.filter((l) => still || l.getBoundingClientRect().top < H * 0.62).length;
        [...v.children].forEach((p, i) => { (p as SVGElement).style.fill = i < n ? fills[i] : '#E3D9C8'; });
        goal = still ? 1 : easeInOut(clamp((H * 0.62 - steps[steps.length - 1].getBoundingClientRect().top) / (H * 0.3)));
      };
      const glide = (t: number) => { now += (goal - now) * (1 - Math.exp(-Math.min(64, Math.max(1, t - last)) / 170)); last = t; const more = Math.abs(goal - now) > 0.0008; if (!more) now = goal; draw(v, 1 - now); raf = more ? requestAnimationFrame(glide) : 0; };
      const go = () => { aim(); if (!raf && now !== goal) { last = performance.now(); raf = requestAnimationFrame(glide); } };
      aim(); now = goal; draw(v, 1 - now);
      addEventListener('scroll', go, { passive: true }); addEventListener('resize', go);
      off.push(() => { removeEventListener('scroll', go); removeEventListener('resize', go); cancelAnimationFrame(raf); });
    }
    return () => { live = false; off.forEach((f) => f()); };
  }, []);
  return null;
}
