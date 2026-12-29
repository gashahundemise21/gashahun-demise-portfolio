import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Gashahun Demise, AI engineer and computer vision researcher';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Social card in the site's dark theme: name, positioning and the hero sculpture with the
// portrait (a PNG built by blender/og_card.py, because the image renderer does not read WebP).
export default async function Image() {
  const hero = await readFile(join(process.cwd(), 'assets/og-hero.png'), 'base64');
  return new ImageResponse(
    <div style={{ background: '#0d0f12', color: '#f1f4f6', width: '100%', height: '100%', display: 'flex', padding: '0 0 0 72px', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 540 }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 20, letterSpacing: 3, color: '#3dd6b0', marginBottom: 34 }}>
          <div style={{ width: 14, height: 14, background: '#3dd6b0', marginRight: 16 }} />
          AI ENGINEERING · COMPUTER VISION
        </div>
        <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -4, fontWeight: 700 }}>Gashahun Demise</div>
        <div style={{ fontSize: 30, color: '#b4bec8', marginTop: 30, lineHeight: 1.35 }}>
          Computer vision models, the evaluations that prove them, and the software that ships them.
        </div>
        <div style={{ fontSize: 18, color: '#8d99a5', marginTop: 40, letterSpacing: 1.5 }}>ADDIS ABABA · GASHAHUNDEMISE.VERCEL.APP</div>
      </div>
      <img src={'data:image/png;base64,' + hero} width={590} height={472} alt="" />
    </div>,
    size,
  );
}
