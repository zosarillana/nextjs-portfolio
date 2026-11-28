"use client";
import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import Reveal from "./Reveal";
import { skillSections } from "@/data/skills";

const clamp = (v: number, lim: number) => Math.max(-lim, Math.min(lim, v));
const SPRING = { stiffness: 120, damping: 16, mass: 0.7 }; // same feel as the project cards
const REST = -0.6; // resting tilt in degrees
const HOVER_CURL = 64; // px

export default function Tools() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.01, margin: "200px" });

  // Page scroll speed -> the sheet sways, like the cards do
  const { scrollY } = useScroll();
  const pageVel = useSpring(useVelocity(scrollY), { stiffness: 400, damping: 50 });
  const page = useTransform(pageVel, (v) => clamp(v / 1500, 1.2));
  const rotateZ = useSpring(useTransform(page, (p) => REST + p * 0.8), SPRING);
  const rotateX = useSpring(useTransform(page, (p) => -p * 5), SPRING);

  // Hover: the bottom-right corner folds up
  const hov = useMotionValue(0);
  const curl = useSpring(useTransform(hov, (h) => h * HOVER_CURL), { stiffness: 200, damping: 18 });

  // Off-screen (or reduced motion): freeze to a resting pose so nothing updates
  const resting = reduce || !inView;

  return (
    <section id="tools" className="mx-auto max-w-6xl px-5 py-28">
      <Reveal from="right">
        <motion.div
          ref={ref}
          className="mx-auto max-w-5xl"
          style={
            resting
              ? { rotate: REST }
              : { originX: 0.5, originY: 0, transformPerspective: 1000, rotateZ, rotateX, willChange: "transform" }
          }
          onHoverStart={() => hov.set(1)}
          onHoverEnd={() => hov.set(0)}
        >
          <div
            className="note note-ruled relative rounded-[3px]"
            style={{
              boxShadow: "0 6px 4px -3px rgba(0,0,0,0.2), 0 24px 36px -14px rgba(0,0,0,0.28)",
            }}
          >
            {/* Two strips of masking tape across the top corners */}
            <span aria-hidden="true" className="masking" style={{ left: "-2.15rem", top: "-0.25rem", transform: "rotate(-45deg)" }} />
            <span aria-hidden="true" className="masking" style={{ right: "-2.15rem", top: "-0.25rem", transform: "rotate(45deg)" }} />

            {/* Notebook details */}
            <span aria-hidden="true" className="note-margin" />
            <span aria-hidden="true" className="note-hole top-[15%]" />
            <span aria-hidden="true" className="note-hole top-[50%]" />
            <span aria-hidden="true" className="note-hole top-[85%]" />
            <div
              aria-hidden="true"
              className="font-type pointer-events-none absolute right-6 top-8 hidden rotate-12 rounded-md border-4 border-[#2b2b2b]/70 px-3 py-1 text-xl uppercase tracking-widest text-[#2b2b2b]/70 sm:block"
            >
              Full stack
            </div>

            <div className="relative">
              {/* Title with a hand-drawn underline, like the project cards */}
              <h2 className="font-type relative h-16 text-3xl leading-[4rem] md:text-4xl">
                Technical skills
                <svg viewBox="0 0 200 10" className="absolute bottom-1 left-0 h-2 w-56" aria-hidden="true">
                  <path d="M2 6 C 30 1, 60 9, 95 4 S 160 8, 198 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </h2>
              <p className="font-type leading-8 text-[var(--ink-soft)]">Zoren Jake Sarillana · Davao City, PH</p>

              {/* Skill sections */}
              <div className="grid md:grid-cols-2 md:gap-x-14">
                {skillSections.map((s, i) => (
                  <Reveal key={s.title} from="up" delay={(i % 2) * 0.1}>
                    <h3 className="font-type flex h-16 items-end gap-3 text-2xl leading-8">
                      <span className="text-base text-[var(--ink-soft)]">({String(i + 1).padStart(2, "0")})</span>
                      <span>{s.title}</span>
                      <span className="mb-1 grid h-6 min-w-6 place-items-center rounded-full border border-[var(--ink)] px-1 text-xs leading-none">
                        {s.items.length}
                      </span>
                    </h3>
                    <ul>
                      {s.items.map((item) => (
                        <li key={item} className="skill flex gap-2 leading-8">
                          <span aria-hidden="true" className="text-[var(--ink-soft)]">–</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Folded corner on hover (a sized div, no clip-path on the paper) */}
            {!reduce && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 z-10 overflow-hidden"
                style={{ width: curl, height: curl }}
              >
                <span
                  className="block h-full w-full"
                  style={{
                    background: "linear-gradient(135deg, #ffffff 0%, #c9c9c4 100%)",
                    clipPath: "polygon(0 0, 100% 0, 0 100%)",
                  }}
                />
              </motion.div>
            )}
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}