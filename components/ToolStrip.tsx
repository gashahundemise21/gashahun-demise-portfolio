'use client';
import { useEffect, useRef, useState } from 'react';
import { hasNight, logoSrc } from '@/lib/logos';

const SLOW = 0.35; // speed under the mouse, so there is time to read a name

const logoAt = (x: number, y: number) => document.elementFromPoint(x, y)?.closest<HTMLElement>('.strip li')?.dataset.logo ?? null;

// The moving strip of logos under the hero. The list is drawn twice so the loop has no gap.
// Under the mouse it slows down and the logo there shows its name; a click pauses it, and another
// starts it again. On a touch screen a tap pauses it and shows the name of the logo.
// It is decorative: the names are also in the "Full toolkit".
export function ToolStrip({ logos }: { logos: { file: string; name: string }[] }) {
  const [paused, setPaused] = useState(false);
  const [named, setNamed] = useState<string | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  const speed = (rate: number) => track.current?.getAnimations().forEach(a => a.updatePlaybackRate(rate));
  // The logos move while the mouse may rest, and browsers do not update :hover for that, so look every frame.
  const look = () => { setNamed(logoAt(mouse.current.x, mouse.current.y)); frame.current = requestAnimationFrame(look); };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <div
      className={paused ? 'strip paused' : 'strip'}
      aria-hidden="true"
      onPointerMove={e => {
        if (e.pointerType !== 'mouse') return;
        mouse.current = { x: e.clientX, y: e.clientY };
        if (!frame.current) { speed(SLOW); look(); }
      }}
      onPointerLeave={e => {
        if (e.pointerType !== 'mouse') return;
        cancelAnimationFrame(frame.current); frame.current = 0;
        speed(1); setNamed(null);
      }}
      onClick={e => {
        if (frame.current) return setPaused(!paused);
        // Touch: another logo shows its name and the strip stays still; the same one starts it again.
        const logo = logoAt(e.clientX, e.clientY), stay = !paused || (logo !== null && logo !== named);
        setPaused(stay); setNamed(stay ? logo : null);
      }}
    >
      <div className="strip-track" ref={track}>
        {[0, 1].map(copy => (
          <ul key={copy}>
            {logos.map(({ file, name }) => (
              <li key={file} data-logo={copy + file} className={named === copy + file ? 'named' : undefined}>
                {/* Small static files with their own size, so next/image has nothing to add. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={hasNight(file) ? 'day-only' : undefined} src={logoSrc(file, false)} width={34} height={34} alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {hasNight(file) && <img className="night-only" src={logoSrc(file, true)} width={34} height={34} alt="" />}
                <span>{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
