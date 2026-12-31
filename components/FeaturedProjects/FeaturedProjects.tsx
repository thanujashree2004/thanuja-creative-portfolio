"use client";

import { useState } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { ModalShell } from "@/components/InteractiveModals/ModalShell";

const kindLabel: Record<Project["kind"], string> = {
  ai: "AI / Machine Learning",
  web: "Web Development",
  fullstack: "Full-Stack Development",
  art: "Creative Art",
};

export function FeaturedProjects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="work" className="px-5 pb-20 pt-6 sm:px-8 lg:pl-[248px]" aria-label="Featured projects">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-8 w-1 rounded-full bg-[#c98bea]" aria-hidden="true" />
              <h2 className="text-4xl font-semibold tracking-tight text-[#f5f0ee] sm:text-5xl">Featured Projects</h2>
            </div>
            <p className="mt-3 pl-4 text-lg text-[#d2c8c8]">
              A glimpse of what I&apos;ve built and explored <span className="text-[#c98bea]">♡</span>
            </p>
          </div>
          <p className="pl-4 text-sm text-[#c8bfbe]">4 projects · real work & creative exploration</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`group overflow-hidden rounded-[22px] border bg-[#2a2425] shadow-[0_16px_40px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-1 ${
                project.featured ? "border-[#8f6a97]" : "border-[#54484c]"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="block w-full text-left"
                aria-label={`Open details for ${project.title}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,#6a625f_0%,#3d3638_100%)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(217,176,241,0.25),transparent_35%),linear-gradient(180deg,rgba(245,240,238,0.06),rgba(0,0,0,0.12))]" />
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className="rounded-xl border border-[#d8cdc8]/30 bg-[#211a19]/25 px-4 py-3 text-center backdrop-blur-[2px]">
                      <p className="text-[11px] tracking-[0.24em] text-[#f0e7e4] uppercase">{project.imageLabel}</p>
                      <p className="mt-1 text-xs text-[#d8cdcc]">Replace with real thumbnail</p>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2 pr-4">
                    <span className="rounded-full bg-[#c98bea]/90 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#211a19]">
                      {kindLabel[project.kind]}
                    </span>
                    {project.featured && (
                      <span className="rounded-full bg-[#211a19]/70 px-2.5 py-1 text-[10px] tracking-wide text-[#f3eceb]">
                        Main AI Project
                      </span>
                    )}
                  </div>
                </div>
              </button>
              <div className="p-5">
                <p className="text-[11px] tracking-[0.16em] text-[#c9a4da] uppercase">{project.category}</p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-[#f5f0ee]">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#d2c8c8]">{project.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#5f5158] bg-[#221c1d] px-2.5 py-1 text-[10px] tracking-wide text-[#efe7e8]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="text-[11px] tracking-[0.16em] text-[#f0e3f5] uppercase transition-colors hover:text-[#d9b0f1]"
                  >
                    Open Project Details
                  </button>
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Open ${project.title} repository`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6a5965] text-[#d9b0f1] transition-colors hover:bg-[#3a2f35]"
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      aria-label={`Open ${project.title} details`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6a5965] text-[#d9b0f1] transition-colors hover:bg-[#3a2f35]"
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ModalShell
        open={!!selected}
        onClose={() => setSelected(null)}
        eyebrow={selected?.category}
        title={selected?.title ?? "Project"}
      >
        {selected && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#5a4f52] bg-[linear-gradient(180deg,#3a3334,#2a2425)] p-4">
              <div className="flex min-h-[180px] items-end rounded-xl border border-dashed border-[#7a6a74] bg-[#211a1a]/40 p-4">
                <span className="rounded bg-[#211a19]/35 px-2 py-1 text-[10px] tracking-[0.2em] text-[#f5f0ee] uppercase">
                  {selected.imageLabel} — replace with real image
                </span>
              </div>
            </div>

            {selected.period && (
              <p className="text-xs tracking-[0.16em] text-[#c9a4da] uppercase">Period: {selected.period}</p>
            )}

            <p className="text-sm leading-7 text-[#ddd3d2]">{selected.description}</p>

            <div>
              <p className="mb-3 text-xs tracking-[0.2em] text-[#c98bea] uppercase">
                {selected.kind === "art" ? "Creative Focus" : "Key Features"}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {selected.keyFeatures.map((feature) => (
                  <li key={feature} className="rounded-xl border border-[#4a3f42] bg-[#221c1c] px-4 py-3 text-sm leading-6 text-[#e6dddd]">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-xs tracking-[0.2em] text-[#c98bea] uppercase">
                {selected.kind === "art" ? "Creative Medium" : "Technologies Used"}
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-[#6a5965] bg-[#2d2628] px-3 py-1.5 text-xs text-[#f0e8ea]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {selected.href ? (
              <a
                href={selected.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-[#c98bea] px-5 py-3 text-sm font-semibold text-[#211a19]"
              >
                <Globe size={16} aria-hidden="true" /> {selected.repoLabel ?? "View Repository"}
              </a>
            ) : (
              <p className="rounded-xl border border-dashed border-[#6a5965] bg-[#2a2325] px-4 py-3 text-sm text-[#d8cdcc]">
                Personal creative project — no external link added. Artwork images can be added here later.
              </p>
            )}
          </div>
        )}
      </ModalShell>
    </section>
  );
}
