"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const SELECTOR = "a, button, [role='tab'], [data-cursor]";
const N = 16; // points in the rubber hose arm
const S = 0.9; // glove scale
const TOUCH_DY = -64; // on touch, the glove floats above your finger so it isn't hidden
const TOUCH_LINGER = 700; // ms the glove stays after you lift your finger

const noopSubscribe = () => () => {};
// false on the server, true in the browser: no effect or extra render needed
const useIsClient = () =>
  useSyncExternalStore(noopSubscribe, () => true, () => false);

export default function Cursor() {
  const reduce = useReducedMotion();
  const enabled = useIsClient();
  const [hover, setHover] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const armRef = useRef<SVGPathElement>(null);
  const handRef = useRef<SVGGElement>(null);

  useEffect(() => {
    // Hide the system cursor only when a real mouse is present
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.documentElement.classList.add("has-custom-cursor");
    }
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, []);

  useEffect(() => {
    const svg = svgRef.current, arm = armRef.current, hand = handRef.current;
    if (!enabled || !svg || !arm || !hand) return;

    const mouse = { x: -300, y: -300, seen: false };
    const pts = Array.from({ length: N }, () => ({ x: 0, y: 0, px: 0, py: 0 }));
    let tilt = 0, tiltV = 0, boing = 0, boingV = 0, prevX = 0;
    let last = performance.now(), raf = 0, scrollRaf = 0;
    let isHover = false, visible = false;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;

    const anchor = () => ({
      x: innerWidth * 0.5 + (mouse.x - innerWidth * 0.5) * 0.35,
      y: innerHeight + 40, // the arm comes in from below the screen
    });

    const reset = () => {
      const a = anchor();
      pts.forEach((p, i) => {
        const t = i / (N - 1);
        p.x = p.px = a.x + (mouse.x - a.x) * t;
        p.y = p.py = a.y + (mouse.y + 52 * S - a.y) * t;
      });
    };

    const show = () => {
      clearTimeout(fadeTimer);
      if (!visible) { visible = true; reset(); }
      svg.style.opacity = "1";
    };
    const hide = () => { visible = false; svg.style.opacity = "0"; };

    const setHoverFrom = (el: Element | null) => {
      const h = !!el?.closest?.(SELECTOR);
      if (h === isHover) return;
      isHover = h;
      setHover(h);
      if (h && !reduce) boingV += 5; // "boing" when you reach something clickable
    };

    /* ---------- Mouse ---------- */
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.seen = true;
      show();
    };
    const onOver = (e: MouseEvent) => setHoverFrom(e.target as Element | null);
    const onDown = (e: PointerEvent) => { if (e.pointerType !== "touch" && !reduce) boing = -0.25; };
    const onUp = (e: PointerEvent) => { if (e.pointerType !== "touch" && !reduce) boingV += 4; };
    const onLeave = () => hide();
    const onEnter = () => { if (mouse.seen) show(); };
    // Scrolling with the wheel moves content under a still mouse: re-check what's under it
    const onScroll = () => {
      if (scrollRaf || !mouse.seen || isTouching) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        setHoverFrom(document.elementFromPoint(mouse.x, mouse.y));
      });
    };

    /* ---------- Touch (touchmove keeps firing while the page scrolls) ---------- */
    let isTouching = false;
    const place = (t: Touch) => {
      mouse.x = t.clientX;
      mouse.y = t.clientY + TOUCH_DY;
      mouse.seen = true;
    };
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      isTouching = true;
      place(t);
      show();
      setHoverFrom(e.target as Element | null);
      if (!reduce) boingV += 5; // pop in
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      place(t);
      setHoverFrom(document.elementFromPoint(t.clientX, t.clientY));
    };
    const onTouchEnd = () => {
      isTouching = false;
      if (!reduce) boing = -0.25; // squish on release...
      setHoverFrom(null);
      fadeTimer = setTimeout(hide, TOUCH_LINGER); // ...then wave goodbye
    };

    /* ---------- Animation loop ---------- */
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const vx = (mouse.x - prevX) / Math.max(dt, 0.001);
      prevX = mouse.x;
      const targetTilt = reduce ? 0 : Math.max(-22, Math.min(22, vx * 0.02));
      tiltV += ((targetTilt - tilt) * 180 - tiltV * 11) * dt;
      tilt += tiltV * dt;
      boingV += (-420 * boing - 14 * boingV) * dt;
      boing += boingV * dt;

      // 1930s "boil": the drawing jitters between 3 poses
      const boil = reduce ? 0 : [-1.5, 0, 1.5][Math.floor(now / 110) % 3];
      const sx = 1 + boing, sy = 1 - boing * 0.8;
      const wx0 = 3 * S, wy0 = 52 * S;
      hand.setAttribute(
        "transform",
        `translate(${mouse.x} ${mouse.y}) rotate(${tilt + boil}) translate(${wx0} ${wy0}) scale(${sx} ${sy}) translate(${-wx0} ${-wy0})`
      );

      if (!reduce) {
        const rad = (tilt * Math.PI) / 180;
        const endX = mouse.x + wx0 * Math.cos(rad) - wy0 * Math.sin(rad);
        const endY = mouse.y + wx0 * Math.sin(rad) + wy0 * Math.cos(rad);
        const a = anchor();
        const rest = Math.max((Math.hypot(endX - a.x, endY - a.y) / (N - 1)) * 1.05, 4);

        pts[0].x = a.x; pts[0].y = a.y;
        pts[N - 1].x = endX; pts[N - 1].y = endY;
        for (let i = 1; i < N - 1; i++) {
          const p = pts[i];
          const vxp = (p.x - p.px) * 0.93, vyp = (p.y - p.py) * 0.93;
          p.px = p.x; p.py = p.y;
          p.x += vxp + 0.06;
          p.y += vyp;
        }
        for (let it = 0; it < 8; it++) {
          for (let i = 0; i < N - 1; i++) {
            const p = pts[i], q = pts[i + 1];
            const dx = q.x - p.x, dy = q.y - p.y;
            const dist = Math.hypot(dx, dy) || 0.0001;
            const diff = (dist - rest) / dist;
            if (i === 0) { q.x -= dx * diff; q.y -= dy * diff; }
            else if (i + 1 === N - 1) { p.x += dx * diff; p.y += dy * diff; }
            else {
              p.x += dx * diff * 0.5; p.y += dy * diff * 0.5;
              q.x -= dx * diff * 0.5; q.y -= dy * diff * 0.5;
            }
          }
        }
        let path = `M${pts[0].x} ${pts[0].y}`;
        for (let i = 1; i < N - 1; i++) {
          path += ` Q${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
        }
        path += ` L${pts[N - 1].x} ${pts[N - 1].y}`;
        arm.setAttribute("d", path);
      }
      raf = requestAnimationFrame(tick);
    };

    const passive = { passive: true } as const;
    window.addEventListener("pointermove", onMove);
    document.addEventListener("mouseover", onOver);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("scroll", onScroll, passive);
    window.addEventListener("touchstart", onTouchStart, passive);
    window.addEventListener("touchmove", onTouchMove, passive);
    window.addEventListener("touchend", onTouchEnd, passive);
    window.addEventListener("touchcancel", onTouchEnd, passive);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrollRaf);
      clearTimeout(fadeTimer);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, reduce]);

  if (!enabled) return null;

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full overflow-visible opacity-0 transition-opacity duration-200"
    >
      <defs>
        {/* The glove silhouette. The fingertip is at (0,0) = the real click point. */}
        <g id="glove-shape" strokeLinejoin="round">
          <path d="M-5 5 a5 5 0 0 1 10 0 V26 H-5 Z" />
          <rect x="-15" y="22" width="36" height="28" rx="12" />
          <circle cx="13" cy="26" r="6" />
          <circle cx="19" cy="34" r="6" />
          <circle cx="19" cy="43" r="6" />
          <ellipse cx="-17" cy="36" rx="6" ry="9" transform="rotate(20 -17 36)" />
          <rect x="-11" y="47" width="28" height="9" rx="4" />
        </g>
      </defs>

      {/* The rubber hose arm */}
      <path ref={armRef} fill="none" stroke="var(--text)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />

      <g ref={handRef}>
        <g transform={`scale(${S})`}>
          {/* Yellow "ta-da" burst when over something clickable */}
          <circle
            cx="4" cy="30" r="34" fill="var(--accent)"
            style={{
              transformBox: "fill-box", transformOrigin: "center",
              transform: hover ? "scale(1)" : "scale(0)",
              transition: "transform .3s cubic-bezier(.34,1.56,.64,1)",
            }}
          />
          {/* Black outline layer, then white fill layer on top */}
          <use href="#glove-shape" fill="#111" stroke="#111" strokeWidth="6" />
          <use href="#glove-shape" fill="#fff" />
          {/* Cartoon glove details: cuff line and three back stitches */}
          <g stroke="#111" strokeWidth="2.2" strokeLinecap="round" fill="none">
            <path d="M-10 48.5 H16" />
            <path d="M-5 30 v8 M1 30 v8 M7 30 v8" />
          </g>
        </g>
      </g>
    </svg>
  );
}