// Small generative header for a work card: a dot grid with a few highlighted points joined by a
// path, seeded by the project's slug so every card looks different but never changes.
// Decorative only; not data.
const COLS = 15;
const ROWS = 4;
const TONES = ['var(--accent)', 'var(--coral)', 'var(--amber)', 'var(--blue)'];

function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    return (h >>> 0) / 4294967296;
  };
}

export function CardArt({ seed, tone }: { seed: string; tone: number }) {
  const rand = seeded(seed);
  const color = TONES[tone % TONES.length];
  const x = (c: number) => 14 + c * 21;
  const y = (r: number) => 16 + r * 20;
  // One highlighted point in every other column, at a random row: reads like a signal trace.
  const points = Array.from({ length: Math.ceil(COLS / 2) }, (_, i) => [i * 2, Math.floor(rand() * ROWS)] as const);
  const on = new Set(points.map(([c, r]) => c + ',' + r));
  const path = points.map(([c, r], i) => (i ? 'L' : 'M') + x(c) + ' ' + y(r)).join(' ');
  return (
    <svg className="card-art" viewBox="0 0 320 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS, r = Math.floor(i / COLS);
        const lit = on.has(c + ',' + r);
        return <circle key={i} cx={x(c)} cy={y(r)} r={lit ? 3 : 1.4} fill={lit ? color : 'var(--dot)'} />;
      })}
      <path d={path} fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>
  );
}
