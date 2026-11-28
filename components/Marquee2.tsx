"use client";
import { useRef } from "react";
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform, useVelocity,
} from "framer-motion";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

const   quote = ["Coding calms"];

function Row({
  items,
  speed,
  outline = false,
}: {
  items: string[];
  speed: number;
  outline?: boolean;
}) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const dir = useRef(1);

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

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const group = [...items, ...items, ...items];

  const Separator = () => (
    <span
      aria-hidden="true"
      className={`ml-12 text-[0.6em] ${outline ? "text-[var(--accent)]" : ""}`}
    >
      ✦
    </span>
  );

  const renderGroup = (g: number) => (
    <div key={g} className="flex shrink-0">
      {group.map((t, i) => (
        <span
          key={i}
          className={`font-display flex items-center whitespace-nowrap px-6 text-[clamp(1.75rem,4.5vw,3.5rem)] font-extrabold uppercase leading-none ${
            outline ? "text-outline" : ""
          }`}
        >
          {t}
          <Separator />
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

export default function Marquee2() {
  return (
    <section aria-label="Skills and tools" className="relative overflow-x-clip py-24 md:py-32">
      <p className="sr-only">
        From 8000 Davao, cool and collected, coding calms.
      </p>
      <div className="relative h-32 md:h-44" aria-hidden="true">
        {/* Single ribbon: solid, moves left */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden bg-[var(--accent)] py-3 text-[var(--on-accent)]">
          <Row items={quote} speed={-5} />
        </div>
      </div>
    </section>
  );
}