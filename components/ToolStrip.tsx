'use client';
import { useState } from 'react';
import { hasNight, logoSrc } from '@/lib/logos';

// The moving strip of logos under the hero. The list is drawn twice so the loop has no gap.
// It keeps moving under the mouse; a click or tap pauses it, and another starts it again.
// It is decorative: the names are in the "Full toolkit".
export function ToolStrip({ logos }: { logos: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={paused ? 'strip paused' : 'strip'} aria-hidden="true" onClick={() => setPaused(!paused)}>
      <div className="strip-track">
        {[0, 1].map(copy => (
          <ul key={copy}>
            {logos.map(file => (
              <li key={file}>
                {/* Small static files with their own size, so next/image has nothing to add. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={hasNight(file) ? 'day-only' : undefined} src={logoSrc(file, false)} width={34} height={34} alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {hasNight(file) && <img className="night-only" src={logoSrc(file, true)} width={34} height={34} alt="" />}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
