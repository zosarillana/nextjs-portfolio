"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/content";

export default function ProjectPanel({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div key="backdrop" className="fixed inset-0 z-50 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            key="panel"
            role="dialog" aria-modal="true" aria-label={project.title}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-lg overflow-y-auto border-l border-[var(--line)] bg-[var(--bg)] p-8"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <button onClick={onClose} className="mb-8 text-sm text-[var(--muted)] hover:text-[var(--text)]">Close</button>
            <p className="text-sm text-[var(--mango)]">{project.client}</p>
            <h3 className="font-display mt-2 text-4xl font-bold">{project.title}</h3>
            <p className="mt-6 text-[var(--muted)]">{project.details}</p>
            <h4 className="mt-8 font-semibold">Built with</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-[var(--line)] px-3 py-1 text-sm text-[var(--muted)]">{s}</li>
              ))}
            </ul>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
