import Reveal from "./Reveal";
import { services } from "@/data/content";

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <Reveal><h2 className="font-display text-4xl font-bold md:text-5xl">What I do</h2></Reveal>
      <div className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {services.map((s, i) => (
          <Reveal key={s.title} from={i % 2 ? "right" : "left"}>
            <div className="grid gap-4 py-10 md:grid-cols-[1fr_2fr]">
              <h3 className="font-display text-2xl font-semibold text-[var(--accent)]">{s.title}</h3>
              <p className="max-w-prose text-[var(--muted)]">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}