"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { services } from "@/data/content";

function Item({
  title,
  text,
  open,
  onToggle,
  index,
}: {
  title: string;
  text: string;
  open: boolean;
  onToggle: () => void;
  index: number;
}) {
  const reduce = useReducedMotion();
  const id = `service-panel-${index}`;

  return (
    <div className="group">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-10 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
      >
        <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
          ({String(index + 1).padStart(2, "0")})
        </span>

        <h3 className="font-display text-2xl font-semibold text-[var(--accent)]">
          <span className="relative inline-block">
            {title}
            <motion.span
              aria-hidden="true"
              className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-current"
              initial={false}
              animate={{ scaleX: open ? 1 : 0 }}
              whileHover={reduce ? undefined : { scaleX: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </span>
        </h3>

        <motion.span
          aria-hidden="true"
          className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-[var(--accent)]"
          animate={{ rotate: open ? 45 : 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 400, damping: 24 }
          }
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="content"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-4 pb-10 md:grid-cols-[1fr_2fr] md:pl-10">
              <div aria-hidden="true" />
              <p className="max-w-prose text-[var(--muted)]">{text}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Services() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-28">
      <Reveal>
        <h2 className="font-display text-4xl font-bold md:text-5xl">What I do</h2>
      </Reveal>

      <div className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {services.map((s, i) => (
          <Reveal key={s.title} from={i % 2 ? "right" : "left"}>
            <Item
              title={s.title}
              text={s.text}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}