import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { hero } from '@/lib/content';

export const alt = 'Gashahun Demise: ' + hero.headline;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Social card in the site's dark theme: name, headline and the confusion-matrix motif.
const MATRIX: (number | 'miss')[][] = [
  [1, 0.1, 0, 0.06],
  [0.08, 0.88, 0.16, 0],
  [0, 'miss', 0.94, 0.1],
  [0.05, 0, 0.12, 0.8],
];

const font = (file: string) => readFile(join(process.cwd(), 'assets/fonts', file));

export default async function Image() {
  const [display, mono, sans] = await Promise.all(['space-grotesk-latin-700-normal.woff', 'jetbrains-mono-latin-500-normal.woff', 'inter-latin-400-normal.woff'].map(font));
  return new ImageResponse(
    <div style={{ background: '#0d0f12', color: '#f1f4f6', width: '100%', height: '100%', display: 'flex', padding: 80, justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 690 }}>
        <div style={{ fontFamily: 'Space Grotesk', fontSize: 108, lineHeight: 0.95, letterSpacing: -5 }}>Gashahun Demise</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'JetBrains Mono', fontSize: 22, lineHeight: 1.6, color: '#3dd6b0', marginTop: 36 }}>
          {[hero.headline.split(' | ').slice(0, 2), hero.headline.split(' | ').slice(2)].map(line => <div key={line[0]}>{line.join(' | ')}</div>)}
        </div>
        <div style={{ fontFamily: 'Inter', fontSize: 28, color: '#b4bec8', marginTop: 28, lineHeight: 1.4 }}>{hero.statement.join(' ')}</div>
        <div style={{ fontFamily: 'JetBrains Mono', fontSize: 20, color: '#8d99a5', marginTop: 40 }}>gashahundemise.vercel.app</div>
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
    { ...size, fonts: [{ name: 'Space Grotesk', data: display, weight: 700 }, { name: 'JetBrains Mono', data: mono, weight: 500 }, { name: 'Inter', data: sans, weight: 400 }] },
  );
}
