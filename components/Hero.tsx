"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

const HEADLINE_STATES = [
  ["Front end.", "Back end.", "Built, by Zo."],
  ["Full stack", "software", "engineer."],
] as const;
const ROTATE_MS = 3500;

export default function Hero() {
  const reduce = useReducedMotion();
  const walker = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [primaryHovered, setPrimaryHovered] = useState(false);
  const [stateIdx, setStateIdx] = useState(0);

  // Preloader handoff — unchanged
  useEffect(() => {
    const go = (e?: Event) => {
      const t = (e as CustomEvent<{ time: number }> | undefined)?.detail?.time;
      if (t && walker.current) {
        try {
          walker.current.currentTime = t;
        } catch {}
      }
      setReady(true);
    };
    if (document.documentElement.dataset.loaded) go();
    else window.addEventListener("preloader:done", go);
    return () => window.removeEventListener("preloader:done", go);
  }, []);

  // Rotate the whole headline
  useEffect(() => {
    if (reduce) return;
    if (!ready) return;
    const id = setInterval(() => {
      setStateIdx((i) => (i + 1) % HEADLINE_STATES.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [reduce, ready]);

  const show = ready || reduce;
  const current = HEADLINE_STATES[stateIdx];

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-x-clip px-5 pt-20 sm:pt-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="relative">
          {/* Back layer: the walker — untouched markup, but the lane is
              clipped on small screens so long words can't be pushed by it */}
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

          {/* Headline */}
          <h1 className="font-display relative z-10 max-w-4xl text-[clamp(2.25rem,9vw,9rem)] font-extrabold leading-[1.02] tracking-tight sm:leading-[0.95]">
            {[0, 1, 2].map((i) => (
              <span
                key={`slot-${i}`}
                className="block overflow-hidden pb-[0.12em] sm:pb-[0.1em]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${stateIdx}-${i}`}
                    className="block"
                    initial={reduce ? false : { y: "110%" }}
                    animate={
                      show
                        ? {
                            y: 0,
                            transition: {
                              duration: 1,
                              delay: 0.25 + i * 0.15,
                              ease,
                            },
                          }
                        : { y: "110%" }
                    }
                    exit={
                      reduce
                        ? undefined
                        : {
                            y: "-110%",
                            transition: {
                              duration: 0.5,
                              ease,
                              delay: i * 0.06,
                            },
                          }
                    }
                  >
                    <span className={i === 2 ? "marker" : ""}>
                      {current[i]}
                    </span>
                  </motion.span>
                </AnimatePresence>
              </span>
            ))}
          </h1>
        </div>

        {/* Lower block */}
        <div className="relative z-10 mt-8 grid gap-8 sm:mt-12 sm:gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <motion.p
            className="max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
          >
            I&apos;m{" "}
            <span className="font-medium text-[var(--text)]">
              {profile.nick}
            </span>
            , a software engineer in {profile.location}. I build calm, careful
            software — the kind that just works.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.9, delay: 1.05, ease }}
          >
            <motion.a
              href="#contact"
              onHoverStart={() => setPrimaryHovered(true)}
              onHoverEnd={() => setPrimaryHovered(false)}
              onFocus={() => setPrimaryHovered(true)}
              onBlur={() => setPrimaryHovered(false)}
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--on-accent)] sm:px-6 sm:py-3"
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -2,
                      scale: 1.03,
                      transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 18,
                      },
                    }
              }
              whileTap={
                reduce
                  ? undefined
                  : { scale: 0.97, transition: { duration: 0.1 } }
              }
            >
              Get in touch
              <motion.span
                aria-hidden="true"
                className="inline-block"
                animate={reduce ? undefined : { x: primaryHovered ? 4 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 14 }}
              >
                →
              </motion.span>
            </motion.a>

            <motion.a
              href="#work"
              className="rounded-full border border-[var(--line)] px-5 py-2.5 font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-6 sm:py-3"
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -2,
                      transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 18,
                      },
                    }
              }
              whileTap={
                reduce
                  ? undefined
                  : { scale: 0.97, transition: { duration: 0.1 } }
              }
            >
              See my work
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href="#work"
          aria-label="Scroll to work"
          className="relative z-10 mt-12 inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[var(--muted)] sm:mt-20"
          initial={reduce ? false : { opacity: 0 }}
          animate={show ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease }}
        >
          <span className="relative block h-px w-10 overflow-hidden bg-[var(--line)] sm:w-12">
            <motion.span
              className="absolute inset-y-0 left-0 w-1/3 bg-[var(--accent)]"
              animate={reduce ? undefined : { x: ["-100%", "300%"] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </span>
          Scroll
        </motion.a>
      </div>
    </section>
  );
}
