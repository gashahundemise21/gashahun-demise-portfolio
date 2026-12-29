import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { profile } from '@/lib/content';

export const alt = 'Gashahun Demise, AI engineer and computer vision researcher';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Social card: name, role and the circular portrait on the site's dark background.
export default async function Image() {
  const photo = profile.photo && 'data:image/jpeg;base64,' + await readFile(join(process.cwd(), 'public', profile.photo), 'base64');
  return new ImageResponse(
    <div style={{ background: '#101214', color: '#eef0f2', width: '100%', height: '100%', display: 'flex', padding: '0 88px', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 660 }}>
        <div style={{ fontSize: 78, lineHeight: 1.1, letterSpacing: -3 }}>Gashahun Demise</div>
        <div style={{ fontSize: 30, color: '#8fc9b7', marginTop: 22 }}>AI engineer and computer vision researcher</div>
        <div style={{ fontSize: 26, color: '#b6bcc3', marginTop: 14 }}>Ethiopian Artificial Intelligence Institute</div>
      </div>
      {photo && <img src={photo} width={340} height={340} style={{ borderRadius: 340, border: '1px solid #3b4148' }} alt="" />}
    </div>,
    size,
  );
}
