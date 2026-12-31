import { boardAt } from '../lib/hinge';

const DEFAULT = ['var(--saf)', 'var(--bone)', 'var(--per)', 'var(--ros)'];
const pts = (t: number) => boardAt(t).map((Q) => Q.map((p) => (p[0] / 1000).toFixed(4) + ',' + (p[1] / 1000).toFixed(4)).join(' '));

/** The four pieces, drawn at one fold and framed for another when the page opens by folding them into place. */
export default function Pieces({ to = 0, from = to, colours = DEFAULT, cls = '', box }: { to?: number; from?: number; colours?: string[]; cls?: string; box?: string }) {
  const all = boardAt(to).flat().map((p) => [p[0] / 1000, p[1] / 1000]);
  const x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0])), y0 = Math.min(...all.map((p) => p[1])), y1 = Math.max(...all.map((p) => p[1]));
  return (
    <svg className={'pcs ' + cls} viewBox={box || [x0, y0, x1 - x0, y1 - y0].map((n) => n.toFixed(4)).join(' ')} preserveAspectRatio="xMaxYMax meet" aria-hidden="true" data-from={from} data-to={to}>
      {pts(from).map((p, i) => <polygon key={i} points={p} style={{ fill: colours[i] }} />)}
    </svg>
  );
}

/** One piece on its own, cropped by the edge of whatever holds it. */
export function Piece({ n, t = 1, fill }: { n: number; t?: number; fill: string }) {
  const Q = boardAt(t)[n].map((p) => [p[0] / 1000, p[1] / 1000]);
  const x0 = Math.min(...Q.map((p) => p[0])), x1 = Math.max(...Q.map((p) => p[0])), y0 = Math.min(...Q.map((p) => p[1])), y1 = Math.max(...Q.map((p) => p[1]));
  return <svg viewBox={[x0, y0, x1 - x0, y1 - y0].map((v) => v.toFixed(4)).join(' ')} aria-hidden="true"><polygon points={Q.map((p) => p[0].toFixed(4) + ',' + p[1].toFixed(4)).join(' ')} style={{ fill }} /></svg>;
}
