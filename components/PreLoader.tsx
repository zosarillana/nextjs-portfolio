"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const MIN_MS = 1500; // minimum time the loader stays on screen
const TEXT = "walking and loading...";
const ease = [0.22, 1, 0.36, 1] as const;

type Phase = "loading" | "zooming" | "fading" | "done";
type Target = { x: number; y: number; scale: number };

export default function Preloader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [target, setTarget] = useState<Target | null>(null);

  // Tell the hero it's go time, then fade the white screen away
  const startFade = useCallback(() => {
    if (document.documentElement.dataset.loaded) return;
    document.documentElement.dataset.loaded = "true";
    window.dispatchEvent(
      new CustomEvent("preloader:done", { detail: { time: videoRef.current?.currentTime ?? 0 } })
    );
    setPhase("fading");
  }, []);

  // Wait for page load (at least MIN_MS), then measure and zoom
  useEffect(() => {
    const start = performance.now();
    let timer: ReturnType<typeof setTimeout>;

    const zoomOrFade = () => {
      const v = videoRef.current;
      const hero = document.getElementById("hero-walker");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !v || !hero) return startFade();

      const a = v.getBoundingClientRect(); // loader walker
      const b = hero.getBoundingClientRect(); // hero walker's resting box
      if (!a.height || !b.height) return startFade();

      setTarget({
        x: window.innerWidth / 2 - (a.left + a.width / 2),
        y: b.top + b.height / 2 - (a.top + a.height / 2),
        scale: b.height / a.height,
      });
      setPhase("zooming");
    };

    const finish = () => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      timer = setTimeout(zoomOrFade, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(timer);
    };
  }, [startFade]);

  // Lock scrolling until the loader is gone
  useEffect(() => {
    document.body.style.overflow = phase === "done" ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FBFBFE]"
      animate={{ opacity: phase === "fading" ? 0 : 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      onAnimationComplete={() => phase === "fading" && setPhase("done")}
    >
      <div className="flex flex-col items-center">
        <motion.video
          ref={videoRef}
          src="/walking.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="mb-5 w-auto max-w-none mix-blend-multiply"
          style={{ height: 240, filter: "brightness(1.03)" }}
          animate={target ? { x: target.x, y: target.y, scale: target.scale } : undefined}
          transition={{ duration: 1.1, ease }}
          onAnimationComplete={() => target && phase === "zooming" && startFade()}
        />
        <motion.p
          className="text-center text-2xl font-bold text-black"
          aria-hidden="true"
          animate={{ opacity: phase === "loading" ? 1 : 0, y: phase === "loading" ? 0 : 16 }}
          transition={{ duration: 0.4 }}
        >
          {TEXT.split("").map((ch, i) => (
            <span key={i} className="wave-letter" style={{ animationDelay: `${i * 0.06}s` }}>
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </motion.p>
      </div>
    </motion.div>
  );
}