"use client";
import { useRef, useState } from "react";
import Reveal from "./Reveal";
import ProjectPanel from "./ProjectPanel";
import { projects, type Project } from "@/data/content";

export default function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<Project | null>(null);
  const slide = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * 440, behavior: "smooth" });

  return (
    <section id="work" className="py-28">
      <div className="mx-auto flex max-w-6xl items-end justify-between px-5">
        <Reveal><h2 className="font-display text-4xl font-bold md:text-5xl">My work</h2></Reveal>
        <div className="flex gap-2">
          {([-1, 1] as const).map((d) => (
            <button key={d} onClick={() => slide(d)} aria-label={d === 1 ? "Next projects" : "Previous projects"}
              className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
              {d === 1 ? "→" : "←"}
            </button>
          ))}
        </div>
      </div>
      <div ref={track} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
        {projects.map((p) => (
          <button key={p.title} onClick={() => setSel(p)}
            className="group flex h-80 w-[82vw] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 text-left transition-colors hover:border-[var(--accent)] sm:w-[420px]">
            <div>
              <p className="text-sm text-[var(--mango)]">{p.client}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-[var(--muted)]">{p.summary}</p>
            </div>
            <p className="text-sm text-[var(--muted)]">{p.stack.slice(0, 4).join(", ")}{p.stack.length > 4 ? "…" : ""}</p>
          </button>
        ))}
      </div>
      <ProjectPanel project={sel} onClose={() => setSel(null)} />
    </section>
  );
}
