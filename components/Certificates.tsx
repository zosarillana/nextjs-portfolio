import Reveal from "./Reveal";
import { certificates } from "@/data/content";

export default function Certificates() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <Reveal><h2 className="font-display text-4xl font-bold md:text-5xl">Certificates</h2></Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {certificates.map((c, i) => (
          <Reveal key={c.title} from={i % 2 ? "right" : "left"}>
            <div className="h-full rounded-2xl border border-[var(--line)] p-6">
              <h3 className="font-display text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-[var(--muted)]">{c.sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
