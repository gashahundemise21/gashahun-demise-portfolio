import { ImageResponse } from 'next/og';

export const alt = 'Gashahun Demise, AI engineer and computer vision researcher';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Social card in the site's dark theme: name, positioning and the confusion-matrix motif.
const MATRIX: (number | 'miss')[][] = [
  [1, 0.1, 0, 0.06],
  [0.08, 0.88, 0.16, 0],
  [0, 'miss', 0.94, 0.1],
  [0.05, 0, 0.12, 0.8],
];

export default function Image() {
  return new ImageResponse(
    <div style={{ background: '#0d0f12', color: '#f1f4f6', width: '100%', height: '100%', display: 'flex', padding: 80, justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 680 }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 22, letterSpacing: 4, color: '#3dd6b0', marginBottom: 34 }}>
          <div style={{ width: 14, height: 14, background: '#3dd6b0', marginRight: 16 }} />
          AI ENGINEERING · COMPUTER VISION
        </div>
        <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -4, fontWeight: 700 }}>Gashahun Demise</div>
        <div style={{ fontSize: 34, color: '#b4bec8', marginTop: 34, lineHeight: 1.35 }}>
          Computer vision models, the evaluations that prove them, and the software that ships them.
        </div>
        <div style={{ fontSize: 20, color: '#8d99a5', marginTop: 46, letterSpacing: 2 }}>ADDIS ABABA · GASHAHUNDEMISE.VERCEL.APP</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 28, border: '2px solid #3dd6b0', borderRadius: 8 }}>
        {MATRIX.map((row, r) => (
          <div key={r} style={{ display: 'flex', gap: 12 }}>
            {row.map((v, c) => (
              <div
                key={c}
                style={{ width: 56, height: 56, borderRadius: 8, background: v === 'miss' ? '#ff8f73' : `rgba(61, 214, 176, ${Math.max(v, 0.07)})` }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
