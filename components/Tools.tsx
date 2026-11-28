"use client";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { skillSections } from "@/data/skills";

export default function Tools() {
  const reduce = useReducedMotion();
  return (
    <section id="tools" className="mx-auto max-w-6xl px-5 py-28">
      <motion.div
        className="paper relative mx-auto max-w-5xl rounded-sm"
        initial={reduce ? false : { opacity: 0, x: 90, rotate: 3 }}
        whileInView={{ opacity: 1, x: 0, rotate: reduce ? 0 : -0.6 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Paper decorations */}
        <span aria-hidden="true" className="tape left-10 -rotate-6" />
        <span aria-hidden="true" className="tape right-12 rotate-3" />
        <span aria-hidden="true" className="paper-margin" />
        <span aria-hidden="true" className="paper-hole top-[15%]" />
        <span aria-hidden="true" className="paper-hole top-[50%]" />
        <span aria-hidden="true" className="paper-hole top-[85%]" />
        <div
          aria-hidden="true"
          className="font-type pointer-events-none absolute right-6 top-8 hidden rotate-12 rounded-md border-4 border-[#c0392b]/70 px-3 py-1 text-xl uppercase tracking-widest text-[#c0392b]/70 sm:block"
        >
          Full stack
        </div>

        {/* Title */}
        <h2 className="font-type h-16 text-3xl leading-[4rem] md:text-4xl">
          <span className="paper-marker">Technical skills</span>
        </h2>
        <p className="font-type leading-8 text-[#5b6577]">Zoren Jake Sarillana · Davao City, PH</p>

        {/* Skill sections */}
        <div className="grid md:grid-cols-2 md:gap-x-14">
          {skillSections.map((s, i) => (
            <Reveal key={s.title} from="up" delay={(i % 2) * 0.1}>
              <h3 className="font-type flex h-16 items-end gap-3 text-2xl leading-8">
                <span className="text-base text-[#c0392b]">({String(i + 1).padStart(2, "0")})</span>
                <span>{s.title}</span>
                <span className="mb-1 grid h-6 min-w-6 place-items-center rounded-full border border-[#c0392b] px-1 text-xs leading-none text-[#c0392b]">
                  {s.items.length}
                </span>
              </h3>
              <ul>
                {s.items.map((item) => (
                  <li key={item} className="skill flex gap-2 leading-8">
                    <span aria-hidden="true" className="text-[#9aa4b5]">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </motion.div>
    </section>
  );
}