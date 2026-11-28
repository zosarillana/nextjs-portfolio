"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;
const lines = ["Front end.", "Back end.", "Both, by Zo."];

export default function Hero() {
  const reduce = useReducedMotion();
  const walker = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  // Wait for the preloader's "done" signal
  useEffect(() => {
    const go = (e?: Event) => {
      const t = (e as CustomEvent<{ time: number }> | undefined)?.detail?.time;
      if (t && walker.current) {
        try {
          walker.current.currentTime = t;
        } catch {} // match the loader's video frame
      }
      setReady(true);
    };
    if (document.documentElement.dataset.loaded) go();
    else window.addEventListener("preloader:done", go);
    return () => window.removeEventListener("preloader:done", go);
  }, []);

  const show = ready || reduce;

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-x-clip px-5 pt-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="relative">
          {/* Back layer: the walker */}
          <div
            id="hero-walker-lane"
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 flex w-screen items-center"
            style={{ left: "calc(50% - 50vw)" }}
          >
            <video
              id="hero-walker"
              ref={walker}
              className={`walker ${ready ? "walker-go" : ""}`}
              src="/walking.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
          </div>

          {/* Front layer: the headline */}
          <h1 className="font-display relative z-10 text-[clamp(3rem,11vw,9rem)] font-extrabold leading-[0.95] tracking-tight">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={show ? { y: 0 } : { y: "110%" }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.15, ease }}
                >
                  <span className={i === 2 ? "marker" : ""}>{l}</span>
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <motion.div
          className="relative z-10 mt-10 max-w-xl"
          initial={reduce ? false : { opacity: 0, x: -60 }}
          animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
          transition={{ duration: 0.9, delay: 0.85, ease }}
        >
          <p className="text-lg text-[var(--muted)]">
            I&apos;m {profile.name}, a web developer in {profile.location}. I
            build clean interfaces, solid APIs, and systems that businesses run
            on.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--on-accent)] transition-transform hover:scale-105"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[var(--line)] px-6 py-3 font-semibold transition-colors hover:border-[var(--accent)]"
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
