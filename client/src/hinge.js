/* The board turning on its hinges, used as progress: open is nothing done, closed is complete (design system, Product UI).
   Geometry and easing come from the brand design system. */
var hingeSvg = (function () {

const h = Math.sqrt(3) / 2, s = Math.pow(3, 0.25) / 2;
const A = [0, 0], B = [1, 0], C = [0.5, h], D = [0.25, h / 2], E = [0.75, h / 2];
const fx = 0.75 - Math.sqrt(s * s - (h / 2) * (h / 2));
const F = [fx, 0], G = [fx + 0.5, 0];
const foot = (P, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, t = (P[0] - a[0]) * ux + (P[1] - a[1]) * uy; return [a[0] + t * ux, a[1] + t * uy]; };
const M = foot(D, E, F), N = foot(G, E, F);
const PIECES = [[A, F, M, D], [D, M, E, C], [F, G, N], [G, B, E, N]];
const rot = (p, c, a) => { const co = Math.cos(a), si = Math.sin(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + co * x - si * y, c[1] + si * x + co * y]; };
const PHI = -Math.atan2(0.618 - 0.185, 0.962 - 0.467);
const cen = (ps) => { let a = 0, X = 0, Y = 0; ps.forEach((Q) => { for (let i = 0; i < Q.length; i++) { const p = Q[i], q = Q[(i + 1) % Q.length], c = p[0] * q[1] - q[0] * p[1]; a += c; X += (p[0] + q[0]) * c; Y += (p[1] + q[1]) * c; } }); return [X / (3 * a), Y / (3 * a)]; };
function boardAt(t) {
  const a = Math.PI * t, q1 = PIECES[0].map((p) => rot(p, D, -a)), q4 = PIECES[3].map((p) => rot(p, E, a)), G2 = rot(G, E, a);
  const q3 = PIECES[2].map((p) => rot(rot(p, E, a), G2, a));
  const ps = [q1, PIECES[1].map((p) => [p[0], p[1]]), q3, q4], c = cen(ps), phi = PHI * t;
  const f = (p) => { const r = rot(p, c, phi); return [(r[0] - c[0]) * 1000, -(r[1] - c[1]) * 1000]; };
  return ps.map((Q) => Q.map(f));
}
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  var NS = 'http://www.w3.org/2000/svg';
  var still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  return function (from, to, colours, label) {
    var svg = document.createElementNS(NS, 'svg');
    var end = [].concat.apply([], boardAt(to)), xs = end.map(function (p) { return p[0]; }), ys = end.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, xs), y0 = Math.min.apply(0, ys);
    svg.setAttribute('viewBox', [x0, y0, Math.max.apply(0, xs) - x0, Math.max.apply(0, ys) - y0].join(' ')); svg.setAttribute('preserveAspectRatio', 'xMaxYMax meet');
    if (label) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label); } else svg.setAttribute('aria-hidden', 'true');
    svg.style.overflow = 'visible';
    var polys = [0, 1, 2, 3].map(function (i) { var p = document.createElementNS(NS, 'polygon'); p.setAttribute('fill', colours[i]); svg.appendChild(p); return p; });
    function draw(t) { boardAt(t).forEach(function (Q, i) { polys[i].setAttribute('points', Q.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ')); }); }
    draw(still ? to : from);
    if (!still && from !== to) { var t0 = null; var step = function (now) { if (t0 === null) t0 = now; var k = Math.min(1, (now - t0) / 900); draw(from + (to - from) * easeInOut(k)); if (k < 1) requestAnimationFrame(step); }; setTimeout(function () { requestAnimationFrame(step); }, 250); }
    return svg;
  };
})();
