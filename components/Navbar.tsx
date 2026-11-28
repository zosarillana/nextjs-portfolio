  "use client";
  import { useEffect, useState } from "react";
  import {
    motion,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
  } from "framer-motion";
  import { profile } from "@/data/content";
  import ThemeToggle from "./ThemeToggle";

  const links = [
    ["Services", "#services"],
    ["Tools", "#tools"],
    ["Work", "#work"],
    ["Timeline", "#timeline"],
    ["Contact", "#contact"],
  ] as const;

  export default function Navbar() {
    const reduce = useReducedMotion();
    const { scrollYProgress, scrollY } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    // Nib position: 0% → 100% mapped from the same spring
    const nibLeft = useTransform(scaleX, (v) => `${v * 100}%`);

    // Track which section is in view
    const [active, setActive] = useState<string>("");
    useEffect(() => {
      const els = links
        .map(([, h]) => document.getElementById(h.slice(1)))
        .filter((el): el is HTMLElement => !!el);
      if (!els.length) return;

      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActive(`#${visible.target.id}`);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }, []);

    // Compact nav after a bit of scroll
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
      const unsub = scrollY.on("change", (v) => setScrolled(v > 24));
      return unsub;
    }, [scrollY]);

    return (
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[var(--nav)] backdrop-blur">
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[padding] duration-300 ${
            scrolled ? "py-3" : "py-4"
          }`}
        >
          {/* Logo with a breathing accent dot */}
          <a
            href="#top"
            className="font-display group relative inline-flex items-baseline text-lg font-bold"
          >
            {profile.nick}
            <motion.span
              aria-hidden="true"
              className="inline-block text-[var(--accent)]"
              animate={
                reduce ? undefined : { opacity: [1, 0.4, 1], scale: [1, 0.85, 1] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              .
            </motion.span>
          </a>

          <div className="flex items-center gap-5">
            <ul className="flex gap-1 text-sm text-[var(--muted)] sm:gap-5">
              {links.map(([label, href]) => {
                const isActive = active === href;
                return (
                  <li key={href} className="relative">
                    <a
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative inline-block px-2 py-1.5 transition-colors ${
                        isActive
                          ? "text-[var(--text)]"
                          : "hover:text-[var(--text)]"
                      }`}
                    >
                      {label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent)] transition-opacity duration-300 ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
            <ThemeToggle />
          </div>
        </nav>

        {/* Progress bar: ink rule + nib */}
        <div className="relative h-0.5 w-full bg-[var(--line)]/40">
          <motion.div
            style={{ scaleX }}
            className="absolute inset-y-0 left-0 w-full origin-left bg-[var(--accent)]"
          />
          {!reduce && (
            <motion.div
              aria-hidden="true"
              style={{ left: nibLeft }}
              className="absolute -top-[3px] h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"
            />
          )}
        </div>
      </header>
    );
  }
