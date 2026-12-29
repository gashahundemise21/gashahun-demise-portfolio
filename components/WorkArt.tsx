// Small illustration at the top of each work card, drawn for what the project is: a leaf under a
// detector, tracked boxes crossing a counting line, parts with one defect, a QR menu feeding orders, an evaluation dashboard, a hub of roles, isolated tenants,
// a kanban board. Decorative only (no data); colours come from the theme and the card's --tone.
const W = 360;
const H = 120;

function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    return h / 4294967296;
  };
}

const faint = 'rgb(var(--accent-rgb) / 0.08)';
// Round computed coordinates to one decimal so the markup stays short and carries no long
// float strings that could be mistaken for figures.
const r1 = (v: number) => Math.round(v * 10) / 10;

function Leaf() {
  const p0 = [44, 98], c = [184, 64], p2 = [320, 30];
  const at = (t: number) => [0, 1].map(i => r1((1 - t) ** 2 * p0[i] + 2 * (1 - t) * t * c[i] + t * t * p2[i]));
  const veins = [0.16, 0.3, 0.44, 0.58, 0.72, 0.86].map(t => at(t));
  return (
    <>
      <path d="M44 98 C 96 20, 242 8, 320 30 C 266 92, 132 116, 44 98 Z" fill={faint} stroke="var(--tone)" strokeOpacity="0.55" />
      <path d="M44 98 Q 184 64 320 30" fill="none" stroke="var(--tone)" strokeOpacity="0.7" />
      {veins.map(([x, y]) => (
        <path key={x} d={`M${x} ${y} q 8 -20 24 -30 M${x} ${y} q 12 14 26 18`} fill="none" stroke="var(--tone)" strokeOpacity="0.35" />
      ))}
      <circle cx="214" cy="54" r="5" fill="var(--coral)" fillOpacity="0.85" />
      <circle cx="230" cy="63" r="3.5" fill="var(--coral)" fillOpacity="0.7" />
      <circle cx="201" cy="66" r="3" fill="var(--coral)" fillOpacity="0.6" />
      <path d="M186 40v-8h10M236 32h10v8M246 74v8h-10M196 82h-10v-8" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <rect className="art-scan" x="30" y="10" width="300" height="1.5" fill="var(--tone)" />
    </>
  );
}

// People and a car with their trails, crossing a counting line.
function Tracker() {
  const people: [number, number, number, string][] = [
    [96, 30, 1, 'M42 92 C 58 90, 82 88, 107 82'],
    [272, 44, 0.8, 'M340 80 C 328 83, 306 85, 292 86'],
  ];
  return (
    <>
      <path d="M20 104H340" stroke="var(--line-strong)" />
      <path d="M176 10V112" stroke="var(--ink-2)" strokeWidth="1.5" strokeDasharray="5 4" />
      <path d="M171 14l5 -6 5 6" fill="none" stroke="var(--ink-2)" />
      {people.map(([x, y, k, trail]) => (
        <g key={x}>
          <path d={trail} fill="none" stroke="var(--tone)" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
          <circle cx={x + 11 * k} cy={y + 10 * k} r={5 * k} fill="var(--ink-2)" fillOpacity="0.55" />
          <rect x={x + 4 * k} y={y + 17 * k} width={14 * k} height={33 * k} rx={6 * k} fill="var(--ink-2)" fillOpacity="0.4" />
          <rect x={x - 4} y={y} width={22 * k + 8} height={52 * k} rx="2" fill={faint} stroke="var(--tone)" strokeWidth="1.5" />
          <rect x={x - 4} y={y - 9} width="20" height="7" rx="1.5" fill="var(--tone)" />
        </g>
      ))}
      <g className="art-lift">
        <path d="M150 98H188" stroke="var(--coral)" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
        <path d="M194 92v-8q0 -3 3 -3h5l6 -9h16l7 9h3q3 0 3 3v8z" fill="var(--ink-2)" fillOpacity="0.4" />
        <circle cx="204" cy="93" r="4" fill="var(--ink-2)" fillOpacity="0.7" />
        <circle cx="226" cy="93" r="4" fill="var(--ink-2)" fillOpacity="0.7" />
        <rect x="189" y="67" width="53" height="33" rx="2" fill="none" stroke="var(--coral)" strokeWidth="1.5" />
        <rect x="189" y="58" width="20" height="7" rx="1.5" fill="var(--coral)" />
      </g>
    </>
  );
}

// A row of identical parts on a belt; the third has a defect, outlined with its heatmap.
function Parts() {
  return (
    <>
      <path d="M16 100H344" stroke="var(--line-strong)" />
      {[70, 143, 216, 289].map(x => (
        <g key={x}>
          <circle cx={x} cy="60" r="28" fill="var(--surface)" stroke={x === 216 ? 'var(--ink-2)' : 'var(--tone)'} strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx={x} cy="60" r="19" fill="none" stroke="var(--line-strong)" />
          <circle cx={x} cy="60" r="8" fill="var(--surface-2)" stroke="var(--ink-2)" strokeOpacity="0.5" />
          <circle cx={x} cy="108" r="3" fill={x === 216 ? 'var(--coral)' : 'var(--accent)'} />
        </g>
      ))}
      <circle cx="230" cy="48" r="14" fill="var(--coral)" fillOpacity="0.16" />
      <circle cx="231" cy="47" r="8.5" fill="var(--coral)" fillOpacity="0.32" />
      <path d="M224 42l5 4-1 4 7 5" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M182 34v-8h10M240 26h10v8M250 86v8h-10M192 94h-10v-8" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <rect className="art-scan" x="30" y="10" width="300" height="1.5" fill="var(--tone)" />
    </>
  );
}

function Qr({ seed }: { seed: string }) {
  const rand = seeded(seed);
  const n = 21, m = 4, ox = 34, oy = 18;
  const finder = (r: number, c: number) => (r < 8 && c < 8) || (r < 8 && c > n - 9) || (r > n - 9 && c < 8);
  const cells: [number, number][] = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!finder(r, c) && rand() < 0.46) cells.push([r, c]);
  const box = (r: number, c: number) => (
    <g key={r + '-' + c}>
      <rect x={ox + c * m + 0.5} y={oy + r * m + 0.5} width={7 * m - 1} height={7 * m - 1} fill="none" stroke="var(--tone)" strokeWidth={m - 1} />
      <rect x={ox + (c + 2) * m} y={oy + (r + 2) * m} width={3 * m} height={3 * m} fill="var(--tone)" />
    </g>
  );
  return (
    <>
      {cells.map(([r, c]) => <rect key={r * n + c} x={ox + c * m} y={oy + r * m} width={m} height={m} fill="var(--ink-2)" fillOpacity="0.75" />)}
      {box(0, 0)}{box(0, n - 7)}{box(n - 7, 0)}
      <path d="M134 60h22" stroke="var(--muted)" strokeDasharray="3 4" />
      <path d="M152 56l5 4-5 4" fill="none" stroke="var(--muted)" />
      {[22, 52, 82].map((y, i) => (
        <g key={y}>
          <rect x="172" y={y} width="160" height="22" rx="3" fill="var(--surface)" stroke="var(--line-strong)" />
          <rect x="178" y={y + 5} width="12" height="12" rx="2" fill="var(--surface-2)" />
          <rect x="198" y={y + 6} width={[70, 52, 62][i]} height="4" rx="2" fill="var(--ink-2)" fillOpacity="0.6" />
          <rect x="198" y={y + 13} width={[40, 46, 30][i]} height="3" rx="1.5" fill="var(--muted)" fillOpacity="0.5" />
          <rect x="294" y={y + 6} width="30" height="10" rx="5" fill={i === 0 ? 'var(--tone)' : 'var(--surface-2)'} fillOpacity={i === 0 ? 0.9 : 1} />
        </g>
      ))}
    </>
  );
}

function Dashboard({ seed }: { seed: string }) {
  const rand = seeded(seed);
  const bars = Array.from({ length: 12 }, (_, i) => r1(22 + rand() * 50 + i * 1.6));
  const pts = bars.map((b, i) => `${58 + i * 24 + 6} ${r1(100 - b)}`).join(' ');
  return (
    <>
      <rect x="28" y="14" width="70" height="5" rx="2.5" fill="var(--ink-2)" fillOpacity="0.6" />
      <rect x="28" y="24" width="44" height="3" rx="1.5" fill="var(--muted)" fillOpacity="0.5" />
      <path d="M50 100H340" stroke="var(--line-strong)" />
      {[40, 60, 80].map(y => <path key={y} d={`M50 ${y}H340`} stroke="var(--line)" strokeDasharray="2 4" />)}
      <g className="art-bars">
        {bars.map((b, i) => (
          <g key={i}>
            <rect x={58 + i * 24} y={r1(100 - b)} width="12" height={b} fill="var(--tone)" fillOpacity="0.22" />
            <rect x={58 + i * 24} y={r1(100 - b)} width="12" height="2" fill="var(--tone)" />
          </g>
        ))}
      </g>
      <polyline points={pts} fill="none" stroke="var(--ink-2)" strokeOpacity="0.7" strokeWidth="1.25" />
    </>
  );
}

function Hub() {
  const cx = 180, cy = 62, r = 44;
  const nodes = Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [r1(cx + Math.cos(a) * r * 1.6), r1(cy + Math.sin(a) * r)];
  });
  return (
    <>
      <ellipse cx={cx} cy={cy} rx={r * 1.6} ry={r} fill="none" stroke="var(--line-strong)" strokeDasharray="3 5" />
      {nodes.map(([x, y]) => <path key={x} d={`M${cx} ${cy}L${x} ${y}`} stroke="var(--tone)" strokeOpacity="0.45" />)}
      {nodes.map(([x, y]) => (
        <g key={'n' + x}>
          <circle cx={x} cy={y} r="8" fill="var(--surface)" stroke="var(--ink-2)" strokeOpacity="0.7" />
          <circle cx={x} cy={y} r="2.5" fill="var(--ink-2)" />
        </g>
      ))}
      <circle cx={cx} cy={cy} r="16" fill="rgb(var(--accent-rgb) / 0.12)" />
      <circle cx={cx} cy={cy} r="9" fill="var(--tone)" />
    </>
  );
}

function Tenants() {
  const cols = [44, 144, 244];
  return (
    <>
      <path d="M194 2v14" stroke="var(--tone)" strokeWidth="1.5" />
      <path d="M189 11l5 6 5-6" fill="none" stroke="var(--tone)" strokeWidth="1.5" />
      {[134, 234].map(x => <path key={x} d={`M${x} 20V112`} stroke="var(--line-strong)" strokeDasharray="4 4" />)}
      {cols.map((x, i) => (
        <g key={x} opacity={i === 1 ? 1 : 0.55}>
          <rect x={x} y="22" width="80" height="12" rx="2" fill={i === 1 ? 'var(--tone)' : 'var(--surface-2)'} />
          {[42, 58, 74, 90].map(y => (
            <g key={y}>
              <rect x={x} y={y} width="80" height="10" rx="2" fill="var(--surface)" stroke={i === 1 ? 'var(--tone)' : 'var(--line-strong)'} strokeOpacity={i === 1 ? 0.6 : 1} />
              <rect x={x + 6} y={y + 3.5} width={30 + ((y + x) % 28)} height="3" rx="1.5" fill="var(--ink-2)" fillOpacity="0.5" />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

function Kanban() {
  const cols: [number, number[]][] = [[34, [30, 56, 82]], [134, [30, 82]], [234, [30, 56]]];
  return (
    <>
      {cols.map(([x, ys], i) => (
        <g key={x}>
          <rect x={x} y="12" width="92" height="104" rx="4" fill="var(--surface-2)" fillOpacity="0.6" />
          <rect x={x + 8} y="18" width={[34, 48, 26][i]} height="4" rx="2" fill="var(--muted)" fillOpacity="0.7" />
          {ys.map(y => (
            <g key={y}>
              <rect x={x + 6} y={y} width="80" height="20" rx="3" fill="var(--surface)" stroke="var(--line-strong)" />
              <rect x={x + 12} y={y + 6} width={[46, 36, 52][i]} height="3" rx="1.5" fill="var(--ink-2)" fillOpacity="0.6" />
              <rect x={x + 12} y={y + 12} width="18" height="3" rx="1.5" fill={i === 2 ? 'var(--accent)' : 'var(--muted)'} fillOpacity="0.6" />
            </g>
          ))}
        </g>
      ))}
      <rect x="140" y="56" width="80" height="20" rx="3" fill="none" stroke="var(--line-strong)" strokeDasharray="3 3" />
      <g className="art-lift" transform="rotate(-5 160 70)">
        <rect x="112" y="60" width="80" height="20" rx="3" fill="var(--surface)" stroke="var(--tone)" strokeWidth="1.5" />
        <rect x="118" y="66" width="44" height="3" rx="1.5" fill="var(--ink)" fillOpacity="0.7" />
        <rect x="118" y="72" width="18" height="3" rx="1.5" fill="var(--tone)" />
      </g>
    </>
  );
}

const ART: Record<string, (p: { seed: string }) => React.ReactNode> = {
  enset: () => <Leaf />,
  'mot-tracker': () => <Tracker />,
  'edge-anomaly-inspector': () => <Parts />,
  'hope-lounge': p => <Qr {...p} />,
  'evaluation-dashboard': p => <Dashboard {...p} />,
  'internship-hub': () => <Hub />,
  saasforge: () => <Tenants />,
  taskflow: () => <Kanban />,
};

export function WorkArt({ slug }: { slug: string }) {
  const draw = ART[slug] ?? ART['evaluation-dashboard'];
  return (
    <svg className="work-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      {draw({ seed: slug })}
    </svg>
  );
}
