"use client";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Reveal from "./Reveal";
import { certificates } from "@/data/content";

const TILT_MAX = 8;

function Certificate({
  item,
  index,
}: {
  item: (typeof certificates)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const spring = { stiffness: 260, damping: 22, mass: 0.6 };
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [TILT_MAX, -TILT_MAX]), spring);
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-TILT_MAX, TILT_MAX]), spring);

  const restRot = (((index * 53) % 5) - 2) * 0.6;

  const glowX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(py, [-0.5, 0.5], ["0%", "100%"]);

  // ⬇️ Called UNCONDITIONALLY, before any early return or conditional JSX
  const glowBackground = useTransform(
    [glowX, glowY],
    ([x, y]: string[]) =>
      `radial-gradient(200px circle at ${x} ${y}, rgba(255,255,255,0.10), transparent 60%)`,
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={
        reduce
          ? { rotate: restRot }
          : {
              rotate: restRot,
              rotateX: rx,
              rotateY: ry,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
              willChange: "transform",
            }
      }
      className="relative h-full"
    >
      <div className="relative h-full overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-1.5">
        <div className="relative flex h-full flex-col rounded-[2px] border border-[var(--line)] bg-[var(--bg)] p-6">
          <Bracket className="left-2 top-2" />
          <Bracket className="right-2 top-2 rotate-90" />
          <Bracket className="bottom-2 left-2 -rotate-90" />
          <Bracket className="bottom-2 right-2 rotate-180" />

          <span
            aria-hidden="true"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border-2 border-dashed text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]"
            style={{ transform: "rotate(-12deg)" }}
          >
            ★
          </span>

          <div className="mt-auto">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--mango)]">
              Certificate
            </p>
            <h3 className="font-display mt-2 text-xl font-semibold leading-snug">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.sub}</p>
          </div>
        </div>

        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-plus-lighter transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glowBackground }}
          />
        )}
      </div>
    </motion.div>
  );
}

function Bracket({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 14 14"
      className={`pointer-events-none absolute h-3.5 w-3.5 text-[var(--line)] ${className ?? ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M1 5 V1 H5" />
    </svg>
  );
}

export default function Certificates() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <Reveal>
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl font-bold md:text-5xl">Certificates</h2>
          <p className="hidden text-xs uppercase tracking-[0.2em] text-[var(--muted)] sm:block">
            {certificates.length} on file
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {certificates.map((c, i) => (
          <Reveal key={c.title} from={i % 2 ? "right" : "left"}>
            <Certificate item={c} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}