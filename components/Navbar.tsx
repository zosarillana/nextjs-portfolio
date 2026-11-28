"use client";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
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
] as const;

export default function Navbar() {
  const reduce = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const nibLeft = useTransform(scaleX, (v) => `${v * 100}%`);

  // Active-section tracking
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

  // Compact on scroll
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 24));
    return unsub;
  }, [scrollY]);

  // Mobile menu
  const [menuOpen, setMenuOpen] = useState(false);

  // Close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Auto-close on desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lock body scroll while open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[var(--nav)] backdrop-blur">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[padding] duration-300 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        {/* Logo with breathing dot */}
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

        {/* Desktop: 4 links + CTA + toggle */}
        <div className="hidden items-center gap-5 md:flex">
          <ul className="flex gap-5 text-sm text-[var(--muted)]">
            {links.map(([label, href]) => {
              const isActive = active === href;
              return (
                <li key={href} className="relative">
                  <a
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-block px-2 py-1.5 transition-colors ${
                      isActive ? "text-[var(--text)]" : "hover:text-[var(--text)]"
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

          {/* Contact — promoted to a persistent accent button */}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] transition-transform hover:scale-[1.03]"
          >
            Get in touch
            <span aria-hidden="true">→</span>
          </a>

          <ThemeToggle />
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span className="relative block h-4 w-5">
              <motion.span
                className="absolute left-0 block h-[1.5px] w-full bg-current"
                animate={
                  menuOpen
                    ? { top: "50%", rotate: 45, y: "-50%" }
                    : { top: "25%", rotate: 0, y: "0%" }
                }
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.span
                className="absolute left-0 block h-[1.5px] w-full bg-current"
                animate={
                  menuOpen
                    ? { top: "50%", rotate: -45, y: "-50%" }
                    : { top: "75%", rotate: 0, y: "-100%" }
                }
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[var(--line)] bg-[var(--nav)] backdrop-blur md:hidden"
          >
            <ul className="flex flex-col px-5 py-4">
              {links.map(([label, href]) => {
                const isActive = active === href;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between rounded-lg px-3 py-3 text-base transition-colors ${
                        isActive
                          ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                          : "text-[var(--muted)] hover:bg-[var(--line)]/30 hover:text-[var(--text)]"
                      }`}
                    >
                      <span>{label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Contact — full-width CTA in the mobile menu */}
            <div className="border-t border-[var(--line)] px-5 py-4">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--on-accent)] transition-transform active:scale-[0.98]"
              >
                Get in touch
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress bar with nib */}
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