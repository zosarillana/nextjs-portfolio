"use client";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Reveal from "./Reveal";
import { timeline } from "@/data/content";

function Entry({
  item,
  index,
}: {
  item: (typeof timeline)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);

  // Per-entry scroll progress: 0 when the entry's dot is at the bottom of
  // the viewport, 1 when it's at the top. We sample at "start end" → "end start"
  // so the dot activates around when it crosses the vertical middle.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });

  // Smooth it so fast scrolls don't strobe the dot
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.6,
  });

  // Dot scale: tiny (0.7) → full (1.0) → slightly shrunk (0.85) as it passes
  const dotScale = useTransform(progress, [0, 0.4, 0.75, 1], [0.7, 1, 1, 0.85]);
  // Dot color: muted → accent as it activates
  const dotColor = useTransform(
    progress,
    [0.2, 0.5],
    ["var(--line)", "var(--accent)"],
  );
  // Halo (glow ring): peaks around activation, then fades as it passes
  const haloOpacity = useTransform(progress, [0.3, 0.5, 0.75], [0, 0.9, 0]);
  const haloScale = useTransform(progress, [0.3, 0.75], [0.6, 2.4]);

  // Content: fade up as the entry activates
  const y = useTransform(progress, [0.15, 0.5], [24, 0]);
  const opacity = useTransform(progress, [0.15, 0.45], [0.35, 1]);

  // First (latest) entry gets a slow breathing pulse regardless of scroll
  const isLatest = index === 0;

  return (
    <li ref={ref} className="relative pb-16 pl-10 last:pb-0">
      {/* Halo ring around the dot — only on the active dot */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[13px] top-[6px] h-7 w-7 rounded-full"
          style={{
            border: "1.5px solid var(--accent)",
            opacity: haloOpacity,
            scale: haloScale,
            willChange: "transform, opacity",
          }}
        />
      )}

      {/* Breathing pulse on the most recent entry */}
      {!reduce && isLatest && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9px] top-[10px] h-5 w-5 rounded-full"
          style={{ background: "var(--accent)", opacity: 0.18 }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.18, 0, 0.18] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* The dot */}
      <motion.span
        aria-hidden="true"
        className="absolute -left-[6px] top-[14px] h-3 w-3 rounded-full border-2"
        style={{
          scale: dotScale,
          borderColor: dotColor,
          background: dotColor,
          transformOrigin: "center",
          willChange: "transform",
        }}
      />

      {/* The content */}
      <motion.div
        style={reduce ? undefined : { y, opacity, willChange: "transform, opacity" }}
      >
        <p className="text-sm text-[var(--mango)]">{item.period}</p>
        <h3 className="font-display mt-1 text-2xl font-semibold">{item.title}</h3>
        <p className="text-[var(--muted)]">{item.org}</p>
        <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-[var(--muted)]">
          {item.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}

function TimelineLine({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  // The filled portion grows from top to bottom
  const scaleY = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div
      aria-hidden="true"
      className="absolute left-0 top-0 h-full w-px bg-[var(--line)]"
    >
      <motion.div
        className="h-full w-full origin-top bg-[var(--accent)]"
        style={{ scaleY, willChange: "transform" }}
      />
    </div>
  );
}

export default function Timeline() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start 0.7", "end 0.4"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    mass: 0.6,
  });

  return (
    <section id="timeline" ref={section} className="mx-auto max-w-6xl px-5 py-28">
      <Reveal>
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl font-bold md:text-5xl">Timeline</h2>
          {/* tiny "in progress" status — sits with the heading like a live tag */}
          <p className="hidden items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)] sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            So far
          </p>
        </div>
      </Reveal>

      <ol className="relative mt-12">
        {/* Scroll-driven line */}
        {reduce ? (
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-px bg-[var(--accent)]"
          />
        ) : (
          <TimelineLine progress={lineProgress} />
        )}

        {timeline.map((t, i) => (
          <Entry key={t.title + t.period} item={t} index={i} />
        ))}
      </ol>
    </section>
  );
}