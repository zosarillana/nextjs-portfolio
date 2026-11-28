import Reveal from "./Reveal";
import { timeline } from "@/data/content";

export default function Timeline() {
  return (
    <section id="timeline" className="mx-auto max-w-6xl px-5 py-28">
      <Reveal><h2 className="font-display text-4xl font-bold md:text-5xl">Timeline</h2></Reveal>
      <ol className="mt-12 border-l border-[var(--line)]">
        {timeline.map((t, i) => (
          <li key={t.title + t.period} className="relative pb-12 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            <Reveal from={i % 2 ? "right" : "left"}>
              <p className="text-sm text-[var(--mango)]">{t.period}</p>
              <h3 className="font-display mt-1 text-2xl font-semibold">{t.title}</h3>
              <p className="text-[var(--muted)]">{t.org}</p>
              <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-[var(--muted)]">
                {t.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
