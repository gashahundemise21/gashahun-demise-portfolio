'use client';
import { useEffect, useRef } from 'react';

// Hero background: a dot grid that lights up like a moving activation map, a viewfinder that
// glides between hot regions, and a soft "attention" spot under the pointer. Decorative only;
// it pauses off-screen and draws one still frame when the visitor prefers reduced motion.
const GAP = 22;
const LEVELS = 10;
// Viewfinder stops: kept in the open upper band, clear of the "Currently" panel below them.
const SPOTS = [[0.66, 0.24], [0.86, 0.32], [0.74, 0.14], [0.93, 0.2], [0.58, 0.34]];

type Palette = { accent: string; coral: string; dot: string };

function palette(): Palette {
  const s = getComputedStyle(document.documentElement);
  return { accent: s.getPropertyValue('--accent-rgb').trim(), coral: s.getPropertyValue('--coral').trim(), dot: s.getPropertyValue('--dot').trim() };
}

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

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
      // A frame's timestamp can predate `start` by a few ms; clamp so the spot index never goes negative.
      const t = Math.max(0, now - start) / 1000;
      ctx.clearRect(0, 0, w, h);

      // Viewfinder target: ease from one hot spot to the next every 3.4 s.
      const seg = 3.4, k = Math.floor(t / seg), p = ease(Math.min(1, ((t % seg) / seg) * 1.6));
      const a = SPOTS[k % SPOTS.length], b = SPOTS[(k + 1) % SPOTS.length];
      const fx = (a[0] + (b[0] - a[0]) * p) * w, fy = (a[1] + (b[1] - a[1]) * p) * h;
      // On narrow screens the copy fills the width, so the viewfinder would sit on the text: dots only.
      const finder = w >= 760;
      const bw = Math.min(150, w * 0.22), bh = bw * 0.72;

      const buckets: number[][] = Array.from({ length: LEVELS }, () => []);
      const hot: number[] = [];
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const nx = x / w, ny = y / h;
          let v = Math.sin(nx * 7 + t * 0.55) * Math.cos(ny * 6 - t * 0.35) + Math.sin((nx + ny) * 5 - t * 0.25) * 0.6;
          v = (v + 1.6) / 3.2; // ~0..1
          v = Math.max(0, (v - 0.46) * 2.2) * Math.min(1, nx * 1.6); // sparse blobs, quieter on the text side
          const dx = x - pointer.x, dy = y - pointer.y;
          v += Math.exp(-(dx * dx + dy * dy) / 9000) * 0.9;
          const inBox = finder && Math.abs(x - fx) < bw / 2 && Math.abs(y - fy) < bh / 2;
          if (inBox && v > 0.28) { hot.push(x, y); continue; }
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
      ctx.fillStyle = colors.coral;
      for (let i = 0; i < hot.length; i += 2) ctx.fillRect(hot[i] - 2, hot[i + 1] - 2, 4, 4);

      if (!finder) { if (!still && onScreen && !document.hidden) raf = requestAnimationFrame(frame); return; }

      // Viewfinder corners.
      const x0 = fx - bw / 2, y0 = fy - bh / 2, x1 = fx + bw / 2, y1 = fy + bh / 2, c = 14;
      ctx.strokeStyle = `rgb(${colors.accent} / 0.9)`; ctx.lineWidth = 1.5; ctx.beginPath();
      ctx.moveTo(x0, y0 + c); ctx.lineTo(x0, y0); ctx.lineTo(x0 + c, y0);
      ctx.moveTo(x1 - c, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + c);
      ctx.moveTo(x1, y1 - c); ctx.lineTo(x1, y1); ctx.lineTo(x1 - c, y1);
      ctx.moveTo(x0 + c, y1); ctx.lineTo(x0, y1); ctx.lineTo(x0, y1 - c);
      ctx.stroke();
      const sy = y0 + ((Math.sin(t * 2.2) + 1) / 2) * bh;
      ctx.fillStyle = `rgb(${colors.accent} / 0.55)`; ctx.fillRect(x0 + 4, sy, bw - 8, 1);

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
