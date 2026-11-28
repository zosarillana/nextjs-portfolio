"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({
  children, from = "left", delay = 0, className = "",
}: { children: React.ReactNode; from?: "left" | "right" | "up"; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  const x = from === "left" ? -80 : from === "right" ? 80 : 0;
  const y = from === "up" ? 48 : 0;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}