'use client';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { logoSrc, logosOf } from '@/lib/logos';

type Group = { group: string; items: string[] };
type Node = { x: number; y: number; a: number };

const HOLD = 4200; // time on each area while the tour runs, in ms (also the CSS progress bar)
const ALL = -1;

// The toolkit as a small network. "All" shows every area with its tools around it; picking an area
// brings its tools to the middle. A tool shows its logo, and its name while the mouse or a finger is on
// it; a skill without a logo shows its name. It tours the areas by itself until the visitor
// picks one or pauses it, and rests off-screen. The canvas is decorative: the same names are listed
// in the "Full toolkit" below it. Under reduced motion it draws still pictures and does not tour.
export function SkillMap({ groups }: { groups: Group[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(ALL);
  const redrawRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(ALL);
  const [touring, setTouring] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    activeRef.current = active;
    redrawRef.current();
  }, [active]);

  useEffect(() => {
    if (!touring || !visible || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setActive(active + 1 < groups.length ? active + 1 : ALL), HOLD);
    return () => clearTimeout(timer);
  }, [active, touring, visible, groups.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Logos for the current theme, loaded once each.
    const images = new Map<string, HTMLImageElement>();
    const files = groups.map(g => g.items.map(logosOf));
    const mouse = { x: -1, y: -1 };
    let night = true;
    const image = (file: string) => {
      const src = logoSrc(file, night);
      let img = images.get(src);
      if (!img) { img = new Image(); img.onload = () => run(); img.src = src; images.set(src, img); }
      return img.complete && img.naturalWidth ? img : null;
    };
    const nodes: { hub: Node; tools: Node[] }[] = groups.map(g => ({ hub: { x: 0, y: 0, a: 0 }, tools: g.items.map(() => ({ x: 0, y: 0, a: 0 })) }));
    let w = 0, h = 0, raf = 0, onScreen = false, placed = false, last = 0, t = 0;
    let css = { accent: '', ink: '', muted: '', line: '', font: '' };

    const readStyle = () => {
      const s = getComputedStyle(canvas), v = (n: string) => s.getPropertyValue(n).trim();
      night = document.documentElement.dataset.theme !== 'light';
      css = { accent: v('--accent-rgb'), ink: v('--ink'), muted: v('--ink-2'), line: v('--muted'), font: s.fontFamily };
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const square = (x: number, y: number, s: number) => ctx.fillRect(x - s / 2, y - s / 2, s, s);

    const draw = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!still) t += dt;
      const pick = activeRef.current, cx = w / 2, cy = h / 2, narrow = w < 560;
      const scale = narrow ? 0.72 : 1, big = narrow ? 28 : 40, small = narrow ? 13 : 19;
      const k = still || !placed ? 1 : 1 - Math.exp(-dt * 5);
      const go = (n: Node, x: number, y: number, a: number) => { n.x += (x - n.x) * k; n.y += (y - n.y) * k; n.a += (a - n.a) * k; };

      groups.forEach((g, i) => {
        const { hub, tools } = nodes[i], on = pick === i, away = pick !== ALL && !on;
        if (on) {
          go(hub, cx, cy, 1);
          const rows = Math.ceil(tools.length / 2), gap = Math.min(narrow ? 52 : 58, (h - 56) / rows);
          tools.forEach((n, j) => {
            const side = j % 2 ? 1 : -1, row = Math.floor(j / 2) - (rows - 1) / 2, u = rows > 1 ? row / ((rows - 1) / 2) : 0;
            go(n, cx + side * w * (narrow ? 0.03 + 0.035 * (1 - u * u) : 0.1 + 0.07 * (1 - u * u)), cy + row * gap + Math.sin(t * 0.9 + j) * 3, 1);
          });
          return;
        }
        const angle = (i / groups.length) * Math.PI * 2 - Math.PI / 2 + Math.sin(t * 0.3) * 0.1, spread = away ? 1.16 : 1;
        go(hub, cx + Math.cos(angle) * w * (narrow ? 0.3 : 0.34) * spread, cy + Math.sin(angle) * h * 0.33 * spread - 12, away ? 0.16 : 1);
        tools.forEach((n, j) => {
          const a = j * 2.4 + i + t * 0.14, r = (32 + 11 * Math.sqrt(j)) * scale;
          go(n, hub.x + Math.cos(a) * r, hub.y + Math.sin(a) * r * 0.82, away ? 0.12 : 0.85);
        });
      });
      placed = true;

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.textBaseline = 'middle';
      groups.forEach((g, i) => {
        const { hub, tools } = nodes[i], on = pick === i;
        // Lines from the middle to each area, then from each area to its tools.
        if (!on) {
          ctx.globalAlpha = hub.a * 0.28; ctx.strokeStyle = css.line;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(hub.x, hub.y); ctx.stroke();
        }
        ctx.strokeStyle = on ? `rgb(${css.accent})` : css.line;
        tools.forEach((n, j) => {
          ctx.globalAlpha = n.a * (on ? 0.4 : 0.26);
          ctx.beginPath(); ctx.moveTo(hub.x, hub.y); ctx.lineTo(n.x, n.y); ctx.stroke();
          if (on && !still) {
            const p = (t * 0.45 + j * 0.13) % 1;
            ctx.globalAlpha = Math.sin(p * Math.PI); ctx.fillStyle = `rgb(${css.accent})`;
            square(hub.x + (n.x - hub.x) * p, hub.y + (n.y - hub.y) * p, 3);
          }
          ctx.globalAlpha = n.a; ctx.fillStyle = on ? `rgb(${css.accent})` : css.muted;
          if (on || !files[i][j].length) return square(n.x, n.y, on ? 6 : 3);
          files[i][j].forEach((file, q) => {
            const img = image(file);
            if (img) ctx.drawImage(img, n.x - small / 2 + (q - (files[i][j].length - 1) / 2) * (small + 2), n.y - small / 2, small, small);
          });
        });
        ctx.globalAlpha = hub.a; ctx.fillStyle = `rgb(${css.accent})`; square(hub.x, hub.y, on ? 10 : 7);
        ctx.globalAlpha = hub.a * 0.5; ctx.strokeStyle = `rgb(${css.accent})`;
        const o = (on ? 24 : 15) + (still ? 0 : Math.sin(t * 2 + i) * 1.5);
        ctx.strokeRect(hub.x - o / 2, hub.y - o / 2, o, o);
      });

      // Names of the areas, or the logos and names of the chosen one.
      if (pick === ALL) {
        ctx.font = `500 ${narrow ? 9.5 : 11.5}px ${css.font}`; ctx.textAlign = 'center'; ctx.fillStyle = css.ink;
        groups.forEach((g, i) => {
          const { hub, tools } = nodes[i], half = ctx.measureText(g.group).width / 2 + 6;
          ctx.globalAlpha = Math.max(0, (hub.a - 0.4) / 0.6);
          ctx.fillText(g.group, Math.min(w - half, Math.max(half, hub.x)), hub.y + (32 + 11 * Math.sqrt(tools.length - 1)) * scale * 0.82 + (narrow ? 15 : 20));
        });
      } else {
        ctx.font = `500 ${narrow ? 10 : 13}px ${css.font}`; ctx.fillStyle = css.ink;
        nodes[pick].tools.forEach((n, j) => {
          const side = j % 2 ? 1 : -1, x = n.x + side * (narrow ? 9 : 12);
          ctx.textAlign = side > 0 ? 'left' : 'right';
          ctx.globalAlpha = Math.max(0, (n.a - 0.5) / 0.5);
          const marks = files[pick][j], width = marks.length * (big + 8);
          marks.forEach((file, q) => {
            const img = image(file);
            const slot = side > 0 ? q : marks.length - 1 - q; // pairs read left to right on both sides
            if (img) ctx.drawImage(img, x + side * (slot * (big + 8) + big / 2) - big / 2, n.y - big / 2, big, big);
          });
          const from = side > 0 ? x : x - width, held = mouse.x >= from && mouse.x <= from + width && Math.abs(mouse.y - n.y) <= big / 2 + 4;
          if (marks.length && !held) return;
          const at = x + side * width;
          ctx.fillText(groups[pick].items[j], at, n.y + 0.5, Math.max(1, (side > 0 ? w - at : at) - 8)); // never past the edge
        });
      }
      ctx.globalAlpha = 1;
      if (!still && onScreen && !document.hidden) raf = requestAnimationFrame(draw);
    };
    function run() { if (!raf && w) { last = 0; raf = requestAnimationFrame(draw); } }
    const point = (e: PointerEvent) => { mouse.x = e.offsetX; mouse.y = e.offsetY; run(); };
    const leave = (e: PointerEvent) => { if (e.pointerType === 'mouse') { mouse.x = -1; run(); } };
    redrawRef.current = run;

    readStyle();
    const ro = new ResizeObserver(() => { resize(); placed = false; run(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; setVisible(onScreen); if (onScreen) run(); }, { threshold: 0.25 });
    io.observe(canvas);
    const mo = new MutationObserver(() => { readStyle(); run(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    canvas.addEventListener('pointermove', point);
    canvas.addEventListener('pointerdown', point);
    canvas.addEventListener('pointerleave', leave);
    document.fonts?.ready.then(run);
    document.addEventListener('visibilitychange', run);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect();
      canvas.removeEventListener('pointermove', point); canvas.removeEventListener('pointerdown', point); canvas.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', run); redrawRef.current = () => {};
    };
  }, [groups]);

  const choose = (i: number) => { setTouring(false); setActive(i); };
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className={touring && visible ? 'map touring' : 'map'} style={{ '--hold': HOLD + 'ms' } as React.CSSProperties}>
      <div className="map-side">
        <h3 className="minor">Frameworks &amp; libraries</h3>
        <div className="map-groups" role="group" aria-label="Show tools by area">
          {[{ group: 'All areas', items: { length: total } }, ...groups].map((g, i) => (
            <button key={g.group} type="button" aria-pressed={active === i - 1} onClick={() => choose(i - 1)}>
              {g.group} <span>{g.items.length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="map-view">
        <canvas ref={canvasRef} aria-hidden="true" />
        <button type="button" className="map-tour" onClick={() => setTouring(!touring)}>
          {touring ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}{touring ? 'Pause' : 'Play'}
        </button>
      </div>
    </div>
  );
}
