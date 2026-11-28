"use client";
import {
  motion,
} from "framer-motion";
import CurrentYear from "./CurrentYear";
import Reveal from "./Reveal";
import { profile } from "@/data/content";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 pb-12 pt-28"
    >
      {/* ——— Closing block ——— */}
      <Reveal from="up">
        {/* Small kicker, like a chapter marker */}
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          The last page
        </p>

        {/* Title, small and calm — the email is the real headline */}
        <h2 className="font-display mt-3 max-w-2xl text-2xl font-semibold leading-snug text-[var(--text)] md:text-3xl">
          Have a project in mind?
        </h2>

        <a
          href={`mailto:${profile.email}`}
          className="font-display mt-8 inline-block break-all text-[clamp(1.5rem,5vw,3.5rem)] font-bold text-[var(--accent)] underline decoration-[var(--line)] underline-offset-8 transition-colors hover:decoration-[var(--accent)]"
        >
          {profile.email}
        </a>

        <p className="mt-10 max-w-prose text-[var(--muted)]">
          {profile.location ? `Based in ${profile.location}. ` : ""}
          Usually replies within a day.
        </p>
      </Reveal>

      {/* ——— Socials as a small “elsewhere” row ——— */}
      <Reveal from="up" delay={0.1}>
        <div className="mt-14 border-t border-[var(--line)] pt-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Elsewhere
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {profile.socials.map((s, i) => (
              <li key={s.label}>
                <motion.a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2 }}
                  className="font-display inline-flex items-baseline gap-1 text-lg font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="text-xs tabular-nums text-[var(--muted)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.label}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* ——— Colophon footer — like the back page of a magazine ——— */}
      <footer className="mt-24 grid gap-4 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)] md:grid-cols-3">
        <p>
          © <CurrentYear /> {profile.name}
        </p>
        <p className="md:text-center">
          {profile.location ? `Set in Davao, PH` : null}
        </p>
        <p className="md:text-right">
          <a
            href="#top"
            className="transition-colors hover:text-[var(--text)]"
          >
            Back to top ↑
          </a>
        </p>
      </footer>
    </section>
  );
}