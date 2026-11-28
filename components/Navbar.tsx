"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/data/content";
import ThemeToggle from "./ThemeToggle";

const links = [["Work", "#work"], ["Tools", "#tools"], ["Timeline", "#timeline"], ["Contact", "#contact"]];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[var(--nav)] backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-display text-lg font-bold">{profile.nick}.</a>
        <div className="flex items-center gap-5">
          <ul className="flex gap-5 text-sm text-[var(--muted)]">
            {links.map(([l, h]) => (
              <li key={h}><a href={h} className="transition-colors hover:text-[var(--text)]">{l}</a></li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
      <motion.div style={{ scaleX }} className="h-0.5 origin-left bg-[var(--accent)]" />
    </header>
  );
}