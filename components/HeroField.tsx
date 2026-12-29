'use client';
import { useEffect, useRef } from 'react';

// Hero background: a dot grid that lights up like a moving activation map, with a soft "attention"
// spot under the pointer. Decorative only; it pauses off-screen and draws one still frame when the
// visitor prefers reduced motion.
const GAP = 22;
const LEVELS = 10;

type Palette = { accent: string; dot: string };

function palette(): Palette {
  const s = getComputedStyle(document.documentElement);
  return { accent: s.getPropertyValue('--accent-rgb').trim(), dot: s.getPropertyValue('--dot').trim() };
}

export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let colors = palette();
    let w = 0, h = 0, raf = 0, onScreen = true;
    const pointer = { x: -1e4, y: -1e4 };
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      // A frame's timestamp can predate `start` by a few ms; clamp so the first frame never runs backwards.
      const t = Math.max(0, now - start) / 1000;
      ctx.clearRect(0, 0, w, h);

      const buckets: number[][] = Array.from({ length: LEVELS }, () => []);
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const nx = x / w, ny = y / h;
          let v = Math.sin(nx * 7 + t * 0.55) * Math.cos(ny * 6 - t * 0.35) + Math.sin((nx + ny) * 5 - t * 0.25) * 0.6;
          v = (v + 1.6) / 3.2; // ~0..1
          v = Math.max(0, (v - 0.46) * 2.2) * Math.min(1, nx * 1.6); // sparse blobs, quieter on the text side
          const dx = x - pointer.x, dy = y - pointer.y;
          v += Math.exp(-(dx * dx + dy * dy) / 9000) * 0.9;
          const level = Math.min(LEVELS - 1, Math.floor(v * LEVELS));
          buckets[level].push(x, y);
        }
      }

      // Idle dots, then lit dots by brightness bucket (one fillStyle per bucket).
      ctx.fillStyle = colors.dot;
      for (let i = 0; i < buckets[0].length; i += 2) ctx.fillRect(buckets[0][i] - 1, buckets[0][i + 1] - 1, 2, 2);
      for (let l = 1; l < LEVELS; l++) {
        const pts = buckets[l];
        if (!pts.length) continue;
        const s = 1.6 + l * 0.22;
        ctx.fillStyle = `rgb(${colors.accent} / ${0.18 + (l / LEVELS) * 0.82})`;
        for (let i = 0; i < pts.length; i += 2) ctx.fillRect(pts[i] - s / 2, pts[i + 1] - s / 2, s, s);
      }

      if (!still && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };

    const ro = new ResizeObserver(() => { resize(); if (still) run(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen && !still) run(); });
    io.observe(canvas);
    const mo = new MutationObserver(() => { colors = palette(); if (still) run(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; };
    const onLeave = () => { pointer.x = pointer.y = -1e4; };
    const onVisible = () => { if (!document.hidden && !still) run(); };
    if (!still) {
      addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      document.addEventListener('visibilitychange', onVisible);
    }
    resize();
    run();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect();
      removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave); document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  return <canvas ref={ref} className="hero-field" aria-hidden="true" />;
}
