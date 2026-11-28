import CurrentYear from "./CurrentYear";
import Reveal from "./Reveal";
import { profile } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-12 pt-28">
      <Reveal from="up">
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          Have a project in mind?
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="font-display mt-8 inline-block break-all text-[clamp(1.5rem,5vw,3.5rem)] font-bold text-[var(--accent)] underline decoration-[var(--line)] underline-offset-8 transition-colors hover:decoration-[var(--accent)]"
        >
          {profile.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-6 text-[var(--muted)]">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="mt-24 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]">
        © <CurrentYear /> {profile.name}. Based in {profile.location}.
      </p>
    </section>
  );
}
