/* The More & Other board: four pieces on three hinges, from open (t = 0) to closed (t = 1).
   Geometry and easing come from the brand design system (Motion, "One movement"). */
export type Pt = [number, number];
const h = Math.sqrt(3) / 2, s = Math.pow(3, 0.25) / 2;
const A: Pt = [0, 0], B: Pt = [1, 0], C: Pt = [0.5, h], D: Pt = [0.25, h / 2], E: Pt = [0.75, h / 2];
const fx = 0.75 - Math.sqrt(s * s - (h / 2) * (h / 2));
const F: Pt = [fx, 0], G: Pt = [fx + 0.5, 0];
const foot = (P: Pt, a: Pt, b: Pt): Pt => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, t = (P[0] - a[0]) * ux + (P[1] - a[1]) * uy; return [a[0] + t * ux, a[1] + t * uy]; };
const M = foot(D, E, F), N = foot(G, E, F);
const PIECES: Pt[][] = [[A, F, M, D], [D, M, E, C], [F, G, N], [G, B, E, N]];
const rot = (p: Pt, c: Pt, a: number): Pt => { const co = Math.cos(a), si = Math.sin(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + co * x - si * y, c[1] + si * x + co * y]; };
const PHI = -Math.atan2(0.618 - 0.185, 0.962 - 0.467);
const cen = (ps: Pt[][]): Pt => { let a = 0, X = 0, Y = 0; ps.forEach((Q) => { for (let i = 0; i < Q.length; i++) { const p = Q[i], q = Q[(i + 1) % Q.length], c = p[0] * q[1] - q[0] * p[1]; a += c; X += (p[0] + q[0]) * c; Y += (p[1] + q[1]) * c; } }); return [X / (3 * a), Y / (3 * a)]; };
export function boardAt(t: number): Pt[][] {
  const a = Math.PI * t, q1 = PIECES[0].map((p) => rot(p, D, -a)), q4 = PIECES[3].map((p) => rot(p, E, a)), G2 = rot(G, E, a);
  const q3 = PIECES[2].map((p) => rot(rot(p, E, a), G2, a));
  const ps = [q1, PIECES[1].map((p) => [p[0], p[1]] as Pt), q3, q4], c = cen(ps), phi = PHI * t;
  const f = (p: Pt): Pt => { const r = rot(p, c, phi); return [(r[0] - c[0]) * 1000, -(r[1] - c[1]) * 1000]; };
  return ps.map((Q) => Q.map(f));
}
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const PIECE_COLOURS = ['#F2B233', '#EFE6D6', '#E8613A', '#F0A7A1'];
