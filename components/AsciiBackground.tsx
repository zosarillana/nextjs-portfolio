"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const RAMP = " .:-=+*#%@"; // light to dense
const FONT = 20; // px
const LH = 26; // line height in px
const FPS = 12;

// ---- tiny seeded rng so splash/bubble placement is stable per-index ----
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Splash = {
  alive: boolean;
  row: number; // grid row it spawned at
  col: number; // grid col
  born: number; // time in seconds
  life: number; // seconds
  strength: number; // 0..1
  seed: number;
};

type Bubble = {
  alive: boolean;
  row: number;
  col: number;
  born: number;
  life: number;
  drift: number; // horizontal drift speed
  rise: number; // rows per second (negative = up)
};

export default function AsciiBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0, h = 0, cols = 0, rows = 0, cw = 8;
    let raf = 0, last = 0;
    const mouse = { x: -9999, y: -9999 };

    // ---- pools ----
    const MAX_SPLASHES = 6;
    const MAX_BUBBLES = 40;
    const splashes: Splash[] = Array.from({ length: MAX_SPLASHES }, () => ({
      alive: false, row: 0, col: 0, born: 0, life: 1, strength: 0, seed: 0,
    }));
    const bubbles: Bubble[] = Array.from({ length: MAX_BUBBLES }, () => ({
      alive: false, row: 0, col: 0, born: 0, life: 1, drift: 0, rise: 0,
    }));

    let nextSplashAt = 1.5; // seconds (relative to start)
    let nextBubbleAt = 0.4;

    const spawnSplash = (t: number) => {
      const slot = splashes.find((s) => !s.alive);
      if (!slot) return;
      const seed = t * 1000 + Math.random() * 999;
      // bias toward waterline (bottom 45%) — splashes happen at the shore
      const shoreRow = Math.floor(rows * (0.55 + hash(seed) * 0.4));
      slot.alive = true;
      slot.row = shoreRow;
      slot.col = Math.floor(hash(seed + 1) * cols);
      slot.born = t;
      slot.life = 0.5 + hash(seed + 2) * 0.35; // 0.5–0.85s
      slot.strength = 0.7 + hash(seed + 3) * 0.5;
      slot.seed = seed;

      // splashes throw off a few bubbles
      const count = 4 + Math.floor(hash(seed + 4) * 5);
      for (let i = 0; i < count; i++) {
        const b = bubbles.find((x) => !x.alive);
        if (!b) break;
        b.alive = true;
        b.row = slot.row + (hash(seed + 10 + i) - 0.5) * 4;
        b.col = slot.col + (hash(seed + 20 + i) - 0.5) * 8;
        b.born = t + i * 0.03;
        b.life = 0.8 + hash(seed + 30 + i) * 0.9;
        b.drift = (hash(seed + 40 + i) - 0.5) * 2.2; // cols/sec
        b.rise = -(0.8 + hash(seed + 50 + i) * 1.4); // up
      }
    };

    const spawnBubble = (t: number) => {
      const b = bubbles.find((x) => !x.alive);
      if (!b) return;
      const seed = t * 1000 + Math.random() * 999;
      b.alive = true;
      // bubbles like the wet band near shore
      b.row = Math.floor(rows * (0.62 + hash(seed) * 0.34));
      b.col = Math.floor(hash(seed + 1) * cols);
      b.born = t;
      b.life = 0.7 + hash(seed + 2) * 1.1;
      b.drift = (hash(seed + 3) - 0.5) * 1.4;
      b.rise = -(0.5 + hash(seed + 4) * 0.9);
    };

    const draw = (time: number) => {
      const color =
        getComputedStyle(document.documentElement).getPropertyValue("--text").trim() || "#111";
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      const t = time / 1000;
      const scroll = window.scrollY * 0.004;
      const mx = mouse.x / cw, my = mouse.y / LH;

      // ---- personality envelopes (all smooth, no jitter) ----

      // Wave set envelope: slow swell/relax cycle.
      // Composed of two incommensurate sines → irregular, tidal feel.
      const setEnv =
        0.75 +
        0.22 * Math.sin(t * 0.18) +
        0.08 * Math.sin(t * 0.47 + 1.3);

      // Global calm/storm drift (very slow, ~1 minute).
      const moodEnv = 0.85 + 0.15 * Math.sin(t * 0.031 + 0.4);

      // Splash scheduling: rare, irregular.
      if (t > nextSplashAt) {
        spawnSplash(t);
        // next splash in 1.2–3.5s
        nextSplashAt = t + 1.2 + hash(t * 13.7) * 2.3;
      }
      // Bubble scheduling: frequent but sparse.
      if (t > nextBubbleAt) {
        spawnBubble(t);
        nextBubbleAt = t + 0.15 + hash(t * 7.1) * 0.35;
      }

      // ---- base wave field ----
      for (let r = 0; r < rows; r++) {
        const shore = r / rows;
        const amp =
          (1 - 0.75 * Math.pow(shore, 1.4)) * setEnv * moodEnv;

        for (let c = 0; c < cols; c++) {
          const swellPhase =
            r * 0.055 + c * 0.009 - t * 1.1 + scroll * 0.6;
          let n = Math.sin(swellPhase) * amp;

          n += 0.45 * Math.sin(r * 0.032 + c * 0.005 - t * 0.55 + 1.7) * amp;
          n += 0.12 * Math.sin(c * 0.10 + r * 0.035 - t * 1.8);

          n /= 1.57;

          const shaped = Math.sign(n) * Math.pow(Math.abs(n), 0.85);

          // threshold also reacts to the set: big sets → lower threshold
          // (more characters) so a big wave feels visually heavier.
          const baseThresh = 0.05 + 0.5 * Math.pow(shore, 2.0);
          const threshold = baseThresh / (0.8 + 0.25 * setEnv);
          let v = Math.max(0, (shaped - threshold) / (1 - threshold));

          const waterline = Math.exp(-Math.pow((shore - 0.85) / 0.06, 2)) * 0.35;
          v += waterline * Math.max(0, shaped);

          const dx = c - mx, dy = (r - my) * 1.6;
          v += Math.exp(-(dx * dx + dy * dy) / 320) * 0.6;

          if (v <= 0.04) continue;
          v = Math.min(v, 1);
          const idx = Math.max(1, Math.round(v * (RAMP.length - 1)));

          const fade = 1 - 0.65 * Math.pow(shore, 2.2);
          ctx.globalAlpha = (0.04 + v * 0.17) * fade;
          ctx.fillText(RAMP[idx], c * cw, r * LH);
        }
      }

      // ---- splashes ----
      for (const s of splashes) {
        if (!s.alive) continue;
        const age = t - s.born;
        if (age > s.life) { s.alive = false; continue; }
        const p = age / s.life; // 0..1
        const radius = 1.5 + p * 7; // expanding ring
        const fade = (1 - p) * s.strength;

        // ring of dense glyphs
        for (let a = 0; a < 14; a++) {
          const ang = (a / 14) * Math.PI * 2 + hash(s.seed + a) * 0.4;
          const rr = radius * (0.8 + hash(s.seed + 100 + a) * 0.5);
          const r2 = s.row + Math.sin(ang) * rr;
          const c2 = s.col + Math.cos(ang) * rr * 1.8; // widen horizontally
          if (r2 < 0 || r2 >= rows || c2 < 0 || c2 >= cols) continue;
          const idx = Math.max(1, Math.round(fade * (RAMP.length - 1)));
          ctx.globalAlpha = Math.min(1, fade * 0.35);
          ctx.fillText(RAMP[idx], Math.floor(c2) * cw, Math.floor(r2) * LH);
        }
        // hot center
        if (p < 0.4) {
          const idx = RAMP.length - 1;
          ctx.globalAlpha = 0.5 * (1 - p / 0.4) * s.strength;
          ctx.fillText(RAMP[idx], Math.floor(s.col) * cw, Math.floor(s.row) * LH);
        }
      }

      // ---- bubbles ----
      for (const b of bubbles) {
        if (!b.alive) continue;
        const age = t - b.born;
        if (age < 0) continue; // not born yet (splash delayed drip)
        if (age > b.life) { b.alive = false; continue; }
        const p = age / b.life;
        const r2 = b.row + b.rise * age;
        const c2 = b.col + b.drift * age;
        if (r2 < 0 || r2 >= rows || c2 < 0 || c2 >= cols) { b.alive = false; continue; }
        // bubbles read as mid-ramp glyphs, fading out
        const idx = 3 + Math.floor(hash(b.col * 31 + b.row * 17) * 3); // roughly '.' ':' '-'
        ctx.globalAlpha = (1 - p) * 0.22;
        ctx.fillText(RAMP[Math.min(idx, RAMP.length - 1)], Math.floor(c2) * cw, Math.floor(r2) * LH);
      }

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT}px "Courier New", monospace`;
      ctx.textBaseline = "top";
      cw = ctx.measureText("M").width;
      cols = Math.ceil(w / cw);
      rows = Math.ceil(h / LH);
      if (reduce) draw(0);
    };

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (time - last < 1000 / FPS) return;
      last = time;
      draw(time);
    };

    const onPointer = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) { mouse.x = t.clientX; mouse.y = t.clientY; }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("touchmove", onTouch, { passive: true });
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [reduce]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}