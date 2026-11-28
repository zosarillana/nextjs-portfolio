"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import Reveal from "./Reveal";
import ProjectPanel from "./ProjectPanel";
import { useCrinkle } from "../hooks/useCrinkle";
import { projects, type Project } from "@/data/content";

const clamp = (v: number, lim: number) => Math.max(-lim, Math.min(lim, v));
const HOVER_CURL = 58;

// One shared spring config — fewer allocations, and Framer can reuse
const CARD_SPRING = { stiffness: 120, damping: 16, mass: 0.7 };

function PaperCard({
  project,
  next,
  index,
  total,
  onOpen,
  railVel,
  pageVel,
  flutterPhase,
}: {
  project: Project;
  next: Project;
  index: number;
  total: number;
  onOpen: () => void;
  railVel: MotionValue<number>;
  pageVel: MotionValue<number>;
  flutterPhase: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.01, margin: "200px" });

  const baseRotate = ((index * 37) % 5) - 2;

  // Clamp BEFORE the spring so a fast flick doesn't whip it for 2 seconds
  const rail = useTransform(railVel, (v) => clamp(v / 1200, 1.2));
  const page = useTransform(pageVel, (v) => clamp(v / 1500, 1.2));

  // One composed rotation transform instead of 4 nested ones
  const rotateZ = useSpring(
    useTransform([rail, page], ([r, p]: number[]) => baseRotate - r * 3 + p * 1.2),
    CARD_SPRING,
  );
  const rotateY = useSpring(
    useTransform(rail, (r) => r * 12),
    CARD_SPRING,
  );
  const tiltX = useSpring(
    useTransform(page, (p) => -p * 8),
    CARD_SPRING,
  );

  // Flutter rides the SHARED phase, not a per-card RAF
  const rotateX = useTransform([tiltX, rail, page, flutterPhase], ([a, r, p, f]: number[]) => {
    const amp = Math.min(Math.abs(r), 1.2) + Math.min(Math.abs(p), 1.2) * 0.6;
    return a + (amp < 0.02 ? 0 : Math.sin(f + index * 1.7) * amp * 5);
  });

  // Hover curl: two small springs, no clip-path
  const hov = useMotionValue(0);
  const hovSpring = useSpring(hov, { stiffness: 200, damping: 18 });
  const sizeR = useSpring(
    useTransform([rail, hovSpring], ([r, h]: number[]) =>
      Math.max(0, Math.min(Math.max(r, 0), 1.2) * 30, h * HOVER_CURL),
    ),
    { stiffness: 160, damping: 14 },
  );
  const sizeL = useSpring(
    useTransform(rail, (r) => Math.max(0, Math.min(Math.max(-r, 0), 1.2) * 30)),
    { stiffness: 160, damping: 14 },
  );

  const slipY = useTransform(hovSpring, (h) => h * 30);
  const slipRot = useTransform(hovSpring, (h) => 4 + h * 3);

  const num = String(index + 1).padStart(2, "0");

  // When off-screen, freeze all transforms to a resting pose — no updates fire.
  const restStyle = useMemo(
    () => (reduce || !inView ? { rotate: baseRotate } : undefined),
    [reduce, inView, baseRotate],
  );

  return (
    <motion.div
      ref={ref}
      className="relative w-[78vw] shrink-0 snap-start sm:w-[340px]"
      style={
        restStyle ?? {
          originX: 0.5,
          originY: 0,
          transformPerspective: 900,
          rotateZ,
          rotateY,
          rotateX,
          willChange: "transform",
        }
      }
    >
      <motion.div
        className="relative"
        style={{ originX: 0.5, originY: 0 }}
        onHoverStart={() => hov.set(1)}
        onHoverEnd={() => hov.set(0)}
        onFocus={() => hov.set(1)}
        onBlur={() => hov.set(0)}
        whileHover={
          reduce
            ? undefined
            : { y: -3, rotate: -1.2, transition: { type: "spring", stiffness: 260, damping: 20 } }
        }
        whileTap={reduce ? undefined : { y: 1, scale: 0.99 }}
      >
        {/* Static shadow layer — box-shadow, not filter */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[3px]"
          style={{
            boxShadow:
              "0 4px 3px -2px rgba(0,0,0,0.18), 0 14px 22px -10px rgba(0,0,0,0.22)",
          }}
        />

        {/* Next-project slip */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-5 z-0 flex h-16 w-44 items-end rounded-[2px] border border-black/10 bg-[#e6e6e1] px-3 pb-2"
          style={reduce ? { rotate: 4 } : { y: slipY, rotate: slipRot }}
        >
          <span className="font-type block w-full truncate text-[11px] uppercase tracking-wider text-[#4a4a4a]">
            Next → {next.title}
          </span>
        </motion.div>

        <motion.button
          onClick={onOpen}
          aria-label={`Open ${project.title}`}
          className="note relative z-10 block h-[22rem] w-full rounded-[3px] p-6 pt-8 text-left focus-visible:outline-offset-[-6px]"
        >
          <div className="relative flex h-full flex-col">
            <div className="font-type flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)]">
              <span>
                No. {num} / {String(total).padStart(2, "0")}
              </span>
              <span className="max-w-[55%] truncate">{project.client}</span>
            </div>

            <h3 className="font-display mt-5 text-[1.7rem] font-bold leading-[1.1]">
              {project.title}
            </h3>
            <svg viewBox="0 0 200 10" className="mt-1 h-2 w-36" aria-hidden="true">
              <path
                d="M2 6 C 30 1, 60 9, 95 4 S 160 8, 198 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-4 text-[15px] leading-snug text-[var(--ink-soft)]">
              {project.summary}
            </p>

            <div className="mt-auto border-t border-dashed border-black/30 pt-3">
              <p className="font-type text-xs leading-relaxed text-[var(--ink-soft)]">
                {project.stack.slice(0, 4).join(" · ")}
                {project.stack.length > 4 ? " · …" : ""}
              </p>
              <p className="font-type mt-1 text-right text-xs uppercase tracking-widest">
                Open →
              </p>
            </div>
          </div>
        </motion.button>

        {/* Taped corners */}
        <span
          aria-hidden="true"
          className="masking"
          style={{ left: "-2.15rem", top: "-0.25rem", transform: "rotate(-45deg)" }}
        />
        <span
          aria-hidden="true"
          className="masking"
          style={{ right: "-2.15rem", top: "-0.25rem", transform: "rotate(45deg)" }}
        />

        {/* Folded corners: sized DIVs, not clip-path */}
        {!reduce && (
          <>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 z-10 overflow-hidden"
              style={{ width: sizeR, height: sizeR, willChange: "width, height" }}
            >
              <span
                className="block h-full w-full"
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, #c9c9c4 100%)",
                  clipPath: "polygon(0 0, 100% 0, 0 100%)",
                }}
              />
            </motion.div>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 z-10 overflow-hidden"
              style={{ width: sizeL, height: sizeL, willChange: "width, height" }}
            >
              <span
                className="block h-full w-full"
                style={{
                  background: "linear-gradient(225deg, #ffffff 0%, #c9c9c4 100%)",
                  clipPath: "polygon(100% 0, 100% 100%, 0 0)",
                }}
              />
            </motion.div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<Project | null>(null);
  const reduce = useReducedMotion();

  // ONE shared phase for all flutter — no per-card RAF
  const flutterPhase = useMotionValue(0);
  useAnimationFrame((t) => {
    if (reduce) return;
    flutterPhase.set(t * 0.013);
  });

  const scrollX = useMotionValue(0);
  const railVel = useSpring(useVelocity(scrollX), { stiffness: 400, damping: 50 });
  const { scrollY } = useScroll();
  const pageVel = useSpring(useVelocity(scrollY), { stiffness: 400, damping: 50 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        scrollX.set(el.scrollLeft);
        raf = 0;
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [scrollX]);

  /* ---------- Crinkle sound (opt-in) ---------- */
  const { enable, disable, play } = useCrinkle();
  const [sound, setSound] = useState(false);
  const soundOn = useRef(false);
  const inView = useInView(section, { amount: 0.25 });
  const inViewRef = useRef(false);
  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  useEffect(() => {
    // Debounce the sound triggers: at most one trigger per 80ms
    let lastRail = 0;
    let lastPage = 0;
    const offRail = railVel.on("change", (v) => {
      const now = performance.now();
      if (soundOn.current && Math.abs(v) > 1200 && now - lastRail > 80) {
        lastRail = now;
        play(Math.min(Math.max(Math.abs(v) / 3000, 0.25), 1));
      }
    });
    const offPage = pageVel.on("change", (v) => {
      const now = performance.now();
      if (soundOn.current && inViewRef.current && Math.abs(v) > 2000 && now - lastPage > 80) {
        lastPage = now;
        play(Math.min(Math.max(Math.abs(v) / 5000, 0.2), 0.8));
      }
    });
    return () => {
      offRail();
      offPage();
    };
  }, [railVel, pageVel, play]);

  const toggleSound = () => {
    if (sound) {
      soundOn.current = false;
      setSound(false);
      disable();
      return;
    }
    void enable().then((ok) => {
      if (!ok) return;
      soundOn.current = true;
      setSound(true);
      play(0.8);
    });
  };

  const slide = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? 340) + 24;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]";

  return (
    <section id="work" ref={section} className="py-28">
      <div className="mx-auto flex max-w-6xl items-end justify-between px-5">
        <Reveal>
          <h2 className="font-display text-4xl font-bold md:text-5xl">What i built</h2>
        </Reveal>
        <div className="flex gap-2">
          <button
            onClick={toggleSound}
            aria-pressed={sound}
            aria-label={sound ? "Turn paper sounds off" : "Turn paper sounds on"}
            title={sound ? "Paper sounds: on" : "Paper sounds: off"}
            className={btn}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4V5z" />
              {sound ? (
                <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
              ) : (
                <path d="m16 9 5 6m0-6-5 6" />
              )}
            </svg>
          </button>
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              onClick={() => slide(d)}
              aria-label={d === 1 ? "Next projects" : "Previous projects"}
              className={btn}
            >
              {d === 1 ? "→" : "←"}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-16 pt-12 md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
      >
        {projects.map((p, i) => (
          <PaperCard
            key={p.title}
            project={p}
            next={projects[(i + 1) % projects.length]}
            index={i}
            total={projects.length}
            railVel={railVel}
            pageVel={pageVel}
            flutterPhase={flutterPhase}
            onOpen={() => setSel(p)}
          />
        ))}
      </div>

      <ProjectPanel project={sel} onClose={() => setSel(null)} />
    </section>
  );
}