"use client";
import { useRef } from "react";
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform, useVelocity,
} from "framer-motion";

// Keeps a number looping between min and max
const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

const skills = ["Front end", "Back end", "UI design", "Clean code", "Davao City"];
const tools = ["Angular", "React", "TypeScript", "Laravel", "ASP.NET", "Tailwind"];

function Row({ items, speed, outline = false }: { items: string[]; speed: number; outline?: boolean }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const dir = useRef(1);

  // Scroll speed -> a multiplier on the marquee speed
  const { scrollY } = useScroll();
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * speed * (delta / 2700);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  // The track holds two identical groups, so sliding by -50% loops with no jump
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const group = [...items, ...items, ...items];

  const renderGroup = (g: number) => (
    <div key={g} className="flex shrink-0">
      {group.map((t, i) => (
        <span
          key={i}
          className={`font-display flex items-center whitespace-nowrap px-6 text-[clamp(1.75rem,4.5vw,3.5rem)] font-extrabold uppercase leading-none ${outline ? "text-outline" : ""}`}
        >
          {t}
          <span className={`ml-12 text-[0.6em] ${outline ? "text-[var(--accent)]" : ""}`}>✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <motion.div style={{ x }} className="flex w-max will-change-transform">
      {renderGroup(0)}
      {renderGroup(1)}
    </motion.div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Skills and tools" className="relative overflow-x-clip py-24 md:py-32">
      <p className="sr-only">Front end, back end, UI design, clean code. Angular, React, TypeScript, Laravel, ASP.NET, Tailwind.</p>
      <div className="relative h-32 md:h-44" aria-hidden="true">
        {/* Ribbon 1: solid, tilted left, moves left */}
        <div className="absolute inset-x-[-6%] top-1/2 z-0 -translate-y-1/2 -rotate-3 overflow-hidden bg-[var(--accent)] py-3 text-[var(--on-accent)]">
          <Row items={skills} speed={-5} />
        </div>
        {/* Ribbon 2: outlined, tilted right, moves right, sits on top */}
        <div className="absolute inset-x-[-6%] top-1/2 z-10 -translate-y-1/2 rotate-2 overflow-hidden border-y border-[var(--line)] bg-[var(--bg)] py-3">
          <Row items={tools} speed={5} outline />
        </div>
      </div>
    </section>
  );
}