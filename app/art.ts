"use client";

/* Generative, canvas-drawn visuals. No images, no fakes: every pixel is drawn
   here, so the page has real image weight without pretending to show client UIs. */

const INK = "#141412";
const PAPER = "#F1F0EA";
const ORANGE = "#FF652F";

type Kind = "hero" | "approach" | "a" | "b" | "c" | "d";

type Item = { c: HTMLCanvasElement; ctx: CanvasRenderingContext2D; kind: Kind; w: number; h: number; dpr: number };

const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function size(it: Item) {
  const r = it.c.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  it.w = Math.max(1, Math.round(r.width));
  it.h = Math.max(1, Math.round(r.height));
  it.dpr = dpr;
  it.c.width = Math.round(it.w * dpr);
  it.c.height = Math.round(it.h * dpr);
  it.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawHero(it: Item, t: number) {
  const { ctx, w, h } = it;
  ctx.clearRect(0, 0, w, h);
  const step = 34;
  for (let y = step / 2; y < h; y += step) {
    for (let x = step / 2; x < w; x += step) {
      const d = Math.hypot(x - w * 0.72, y - h * 0.5) / Math.max(w, h);
      const wave = Math.sin(d * 9 - t * 0.9) * 0.5 + 0.5;
      const a = 0.06 + wave * 0.1 * Math.max(0, 1 - d * 1.5);
      ctx.fillStyle = `rgba(20,20,18,${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawApproach(it: Item, t: number) {
  const { ctx, w, h } = it;
  ctx.clearRect(0, 0, w, h);
  const rows = Math.floor(h / 26);
  for (let i = 0; i < rows; i++) {
    const y = 18 + i * 26;
    const base = 0.06 + rnd(i) * 0.1;
    const phase = t * 0.35 + i * 0.7;
    const len = w * (0.12 + 0.5 * (0.5 + 0.5 * Math.sin(phase)));
    const x0 = w * 0.08 + Math.sin(phase * 0.6 + i) * 24;
    ctx.strokeStyle = `rgba(241,240,234,${base.toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x0 + len, y);
    ctx.stroke();
    if (i % 7 === 3) {
      ctx.strokeStyle = "rgba(255,101,47,.5)";
      ctx.beginPath();
      ctx.moveTo(x0 + len, y);
      ctx.lineTo(x0 + len + 40 + Math.sin(phase) * 30, y);
      ctx.stroke();
    }
  }
}

function drawA(it: Item, t: number) {
  // trading: streaming price lines
  const { ctx, w, h } = it;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(241,240,234,.09)";
  ctx.lineWidth = 1;
  for (let i = 1; i < 6; i++) {
    const y = (h / 6) * i;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  const lines = [
    { c: "rgba(241,240,234,.55)", amp: 0.16, sp: 1.0, off: 0 },
    { c: "rgba(241,240,234,.3)", amp: 0.1, sp: 1.6, off: 2.1 },
    { c: ORANGE, amp: 0.2, sp: 0.7, off: 4.4 },
  ];
  lines.forEach((l) => {
    ctx.strokeStyle = l.c;
    ctx.lineWidth = l.c === ORANGE ? 2 : 1.2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const p = x / w;
      const n =
        Math.sin(p * 7 + t * l.sp + l.off) * 0.5 +
        Math.sin(p * 17 + t * l.sp * 1.7 + l.off) * 0.28 +
        Math.sin(p * 41 + t * l.sp * 0.6) * 0.12;
      const y = h * 0.5 - n * h * l.amp - (l.off - 2) * 6;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
}

function drawB(it: Item, t: number) {
  // billing: bars with a live highlight
  const { ctx, w, h } = it;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, w, h);
  const n = 16;
  const gap = w / n;
  const bw = gap * 0.46;
  for (let i = 0; i < n; i++) {
    const base = 0.18 + rnd(i) * 0.42;
    const v = base + Math.sin(t * 1.1 + i * 0.55) * 0.13;
    const bh = Math.max(0.08, v) * h * 0.78;
    const hot = i === Math.floor((Math.sin(t * 0.6) * 0.5 + 0.5) * (n - 1));
    ctx.fillStyle = hot ? ORANGE : "rgba(241,240,234,.5)";
    const x = i * gap + gap * 0.24;
    ctx.fillRect(x, h * 0.88 - bh, bw, bh);
  }
  ctx.strokeStyle = "rgba(241,240,234,.18)";
  ctx.beginPath();
  ctx.moveTo(0, h * 0.88);
  ctx.lineTo(w, h * 0.88);
  ctx.stroke();
}

function drawC(it: Item, t: number) {
  // kyc: node lattice with travelling pulses
  const { ctx, w, h } = it;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, w, h);
  const cols = 7;
  const rows = 5;
  const pts: [number, number][] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      pts.push([(w / (cols + 1)) * (x + 1), (h / (rows + 1)) * (y + 1)]);
    }
  }
  ctx.strokeStyle = "rgba(241,240,234,.12)";
  ctx.lineWidth = 1;
  pts.forEach((p, i) => {
    pts.slice(i + 1).forEach((q) => {
      const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
      if (d < Math.min(w, h) * 0.34) {
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
        ctx.stroke();
      }
    });
  });
  pts.forEach((p, i) => {
    const pulse = Math.sin(t * 1.4 + i * 0.45) * 0.5 + 0.5;
    ctx.fillStyle = pulse > 0.82 ? ORANGE : `rgba(241,240,234,${0.25 + pulse * 0.45})`;
    ctx.beginPath();
    ctx.arc(p[0], p[1], pulse > 0.82 ? 4.2 : 2.4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawD(it: Item, t: number) {
  // clinic: concentric rings + a sweeping arc
  const { ctx, w, h } = it;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, w, h);
  const cx = w * 0.5;
  const cy = h * 0.52;
  const R = Math.min(w, h) * 0.42;
  for (let i = 1; i <= 5; i++) {
    const r = (R / 5) * i;
    ctx.strokeStyle = `rgba(241,240,234,${0.08 + i * 0.03})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = ORANGE;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.72, t * 0.8, t * 0.8 + 1.15);
  ctx.stroke();
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  g.addColorStop(0, "rgba(255,101,47,.22)");
  g.addColorStop(1, "rgba(255,101,47,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
}

const DRAW: Record<Kind, (it: Item, t: number) => void> = {
  hero: drawHero,
  approach: drawApproach,
  a: drawA,
  b: drawB,
  c: drawC,
  d: drawD,
};

export function mountArt(root: HTMLElement) {
  const items: Item[] = [];
  root.querySelectorAll<HTMLCanvasElement>("canvas[data-art]").forEach((c) => {
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const it: Item = { c, ctx, kind: (c.dataset.art as Kind) || "a", w: 1, h: 1, dpr: 1 };
    size(it);
    items.push(it);
  });
  if (!items.length) return () => {};

  const ro = new ResizeObserver(() => items.forEach(size));
  items.forEach((i) => ro.observe(i.c));

  let raf = 0;
  const t0 = performance.now();
  const loop = () => {
    const t = (performance.now() - t0) / 1000;
    items.forEach((it) => DRAW[it.kind](it, t));
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
  };
}
