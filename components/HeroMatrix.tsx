// Hero motif shared with the GitHub profile artwork: a confusion matrix inside a detection
// viewfinder, with one misclassified cell. A conceptual illustration, not model output.
const MATRIX: (number | 'miss')[][] = [
  [1, 0.1, 0, 0.06],
  [0.08, 0.88, 0.16, 0],
  [0, 'miss', 0.94, 0.1],
  [0.05, 0, 0.12, 0.8],
];
const CLASSES = ['A', 'B', 'C', 'D'];

export function HeroMatrix() {
  return (
    <figure className="matrix" aria-hidden="true">
      <div className="matrix-frame">
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        <span className="scan" />
        <div className="matrix-axis top">{CLASSES.map(c => <span key={c}>{c}</span>)}</div>
        <div className="matrix-axis side">{CLASSES.map(c => <span key={c}>{c}</span>)}</div>
        <div className="matrix-grid">
          {MATRIX.flatMap((row, r) =>
            row.map((v, c) => (
              <span
                key={r + '-' + c}
                className={v === 'miss' ? 'cell miss' : 'cell'}
                style={{ '--o': v === 'miss' ? 1 : v, '--d': (r + c) * 70 + 'ms' } as React.CSSProperties}
              />
            )),
          )}
        </div>
      </div>
      <figcaption><span>predicted →</span><span>illustration</span></figcaption>
    </figure>
  );
}
