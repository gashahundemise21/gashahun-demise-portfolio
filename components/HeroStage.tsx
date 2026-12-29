'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { ThemedArt } from '@/components/ThemedArt';
import { REST, STAGE, frameSrc, yawAt } from '@/lib/stage';

// The hero sculpture: an input image, the feature maps read from it, and a confusion matrix.
// Every visitor gets one still. With a mouse, a wide screen and motion allowed, the rest of the
// turntable loads once the page is idle, and the sculpture turns to follow the pointer.
// `photo` (profile.photo) replaces the leaf on the input pane.
const REST_FRAME = Math.round(REST * (STAGE.frames - 1));
const ALT = '3D illustration: an image, the feature maps a vision model reads from it, and a confusion matrix with one miss';

type Theme = 'night' | 'day';
const activeTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'day' : 'night');

export function HeroStage({ photo, name }: { photo: string | null; name: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current, ctx = canvasRef.current?.getContext('2d');
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!stage || !ctx || saveData) return;
    if (!matchMedia('(min-width: 1081px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

    let frames: HTMLImageElement[] | null = null;
    let pos = REST, target = REST, raf = 0, hello = 0, gone = false, onScreen = true;
    const cache = new Map<Theme, HTMLImageElement[]>();

    const draw = () => {
      if (!frames) return;
      // Blend the two nearest stills. `lighter` adds premultiplied pixels, which is an exact cross-fade.
      const f = pos * (STAGE.frames - 1), i = Math.min(STAGE.frames - 2, Math.floor(f)), t = f - i;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, STAGE.width, STAGE.height);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 1 - t; ctx.drawImage(frames[i], 0, 0);
      ctx.globalAlpha = t; ctx.drawImage(frames[i + 1], 0, 0);
      stage.style.setProperty('--yaw', yawAt(pos).toFixed(3) + 'deg');
    };
    const tick = (now: number) => {
      raf = 0;
      if (hello) {
        // One slow swing when the turntable is ready, to show that it moves.
        const t = Math.max(0, now - hello) / 3000;
        if (t < 1) target = REST + 0.42 * Math.sin(t * Math.PI * 2) * (1 - t * 0.4);
        else { hello = 0; target = REST; }
      }
      pos += (target - pos) * 0.075;
      draw();
      if (hello || Math.abs(target - pos) > 0.0008) wake();
    };
    const wake = () => { if (!raf && frames && onScreen && !gone) raf = requestAnimationFrame(tick); };

    const load = async () => {
      const theme = activeTheme();
      let set = cache.get(theme);
      if (!set) {
        frames = null;
        stage.classList.remove('turning');
        set = Array.from({ length: STAGE.frames }, (_, i) => { const img = new window.Image(); img.src = frameSrc(theme, i); return img; });
        try { await Promise.all(set.map(img => img.decode())); } catch { return; } // keep the still
        cache.set(theme, set);
        if (gone || theme !== activeTheme()) return;
        if (cache.size === 1) hello = performance.now();
      }
      frames = set;
      draw();
      stage.classList.add('turning');
      wake();
    };

    const onMove = (e: PointerEvent) => { hello = 0; target = Math.min(1, Math.max(0, e.clientX / innerWidth)); wake(); };
    const onLeave = () => { target = REST; wake(); };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; wake(); });
    io.observe(stage);
    const mo = new MutationObserver(load);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    const start = setTimeout(load, 600); // after first paint and hydration
    return () => {
      gone = true;
      clearTimeout(start); cancelAnimationFrame(raf); io.disconnect(); mo.disconnect();
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // The portrait's place in the scene, in CSS axes (y down, z towards the viewer). It floats just
  // in front of the leaf relief, which stands 0.55 units proud of the pane.
  const { pane } = STAGE;
  const vars = {
    '--view': STAGE.view, '--dist': STAGE.dist, '--elev': -STAGE.elev + 'deg', '--yaw': yawAt(REST) + 'deg',
    '--tx': pane.x, '--ty': -pane.z, '--tz': 0.62 - pane.y, '--pw': pane.w, '--ph': pane.h,
  } as React.CSSProperties;
  return (
    <figure className="stage-wrap">
      <div ref={stageRef} className="stage" style={vars}>
        <ThemedArt className="stage-still" night={frameSrc('night', REST_FRAME)} day={frameSrc('day', REST_FRAME)} width={STAGE.width} height={STAGE.height} alt={ALT} />
        <canvas ref={canvasRef} className="stage-live" width={STAGE.width} height={STAGE.height} aria-hidden="true" />
        {photo && (
          <div className="stage-photo">
            <Image src={photo} alt={'Portrait of ' + name} fill sizes="(min-width: 1081px) 300px, 45vw" draggable={false} />
          </div>
        )}
      </div>
      <figcaption>Image <span aria-hidden="true" /> Features <span aria-hidden="true" /> Evaluation</figcaption>
    </figure>
  );
}
