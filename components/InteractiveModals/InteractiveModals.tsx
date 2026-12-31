"use client";

import { ModalShell } from "./ModalShell";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import type { InteractionId } from "@/data/deskObjects";

type Props = {
  active: Exclude<InteractionId, "none" | "lamp" | "camera"> | null;
  onClose: () => void;
};

export function InteractiveModals({ active, onClose }: Props) {
  return (
    <>
      <ModalShell open={active === "monitor"} onClose={onClose} eyebrow="Developer Desktop" title="Good Ideas Loading">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#4a3f42] bg-[#201a1a] p-5">
            <p className="mb-3 text-xs tracking-[0.2em] text-[#c98bea] uppercase">Projects</p>
            <ul className="space-y-3 text-sm text-[#e8e0df]">
              {projects.map((p) => (
                <li key={p.id} className="border-b border-[#3d3436] pb-3 last:border-0 last:pb-0">
                  <p className="font-medium text-[#f5f0ee]">{p.title}</p>
                  <p className="mt-1 text-[#c8bfbe]">{p.tags.join(" · ")}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#4a3f42] bg-[#201a1a] p-5">
            <p className="mb-3 text-xs tracking-[0.2em] text-[#c98bea] uppercase">Technologies</p>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-[#6a5965] bg-[#2d2628] px-3 py-1.5 text-xs text-[#f0e8ea]">
                  {skill}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-[#c8bfbe]">
              A quick view of my real projects and the technologies I work with.
            </p>
          </div>
        </div>
      </ModalShell>

      <ModalShell open={active === "sketchbook"} onClose={onClose} eyebrow="Artwork Gallery" title="Sketchbook">
        <p className="mb-5 max-w-2xl text-sm leading-7 text-[#d4cbca]">
          Placeholder gallery for artwork. Real artwork images can be added here later (no sample art is claimed as yours).
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {["Artwork Placeholder 1", "Artwork Placeholder 2", "Artwork Placeholder 3"].map((label) => (
            <div key={label} className="aspect-[4/5] rounded-2xl border border-[#5a4f52] bg-[linear-gradient(180deg,#3a3234,#2a2425)] p-4 paper-shadow">
              <div className="flex h-full items-end rounded-xl border border-dashed border-[#7a6a74] bg-[#211a1a]/40 p-4">
                <span className="text-xs tracking-[0.16em] text-[#c8bfbe] uppercase">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </ModalShell>

      <ModalShell open={active === "headphones"} onClose={onClose} eyebrow="Creative Lab" title="Creative Interests">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { title: "AI & Intelligent Systems", text: "Exploring practical AI, machine learning, and NLP to build useful human-centered tools." },
            { title: "UI/UX Design", text: "Designing interfaces that feel clear, warm, and thoughtfully crafted." },
            { title: "Creative Coding", text: "Blending code and visual storytelling into interactive web experiences." },
            { title: "Art & Visual Exploration", text: "Expressive pencil portraits, traditional drawing, and creative visual storytelling." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#4a3f42] bg-[#221c1c] p-5">
              <p className="font-medium text-[#f5f0ee]">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-[#cfc5c4]">{item.text}</p>
            </div>
          ))}
        </div>
      </ModalShell>

      <ModalShell open={active === "architecture"} onClose={onClose} eyebrow="Featured Project" title="Architecture Design & Portfolio Website">
        <div className="grid gap-6 sm:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-[#5a4f52] bg-[linear-gradient(180deg,#cfc8ba,#9f978f)] p-4 text-[#2f2928]">
            <div className="flex min-h-[220px] items-end rounded-xl border border-[#f0e7df]/60 bg-[#8b8480]/35 p-4">
              <span className="rounded bg-[#211a19]/25 px-2 py-1 text-[10px] tracking-[0.2em] text-[#f5f0ee]">PROJECT IMAGE PLACEHOLDER</span>
            </div>
          </div>
          <div>
            <p className="text-sm leading-7 text-[#ddd3d2]">
              {projects.find((p) => p.id === "ts-architecture")?.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(projects.find((p) => p.id === "ts-architecture")?.technologies ?? []).map((t) => (
                <span key={t} className="rounded-full border border-[#6a5965] px-3 py-1.5 text-xs text-[#e8dce6]">{t}</span>
              ))}
            </div>
            <a href="https://github.com/thanujashree2004/ts-architecture-website" target="_blank" rel="noreferrer noopener" className="mt-5 inline-flex rounded-full bg-[#c98bea] px-4 py-2 text-xs font-semibold text-[#211a19]">
              View Repository
            </a>
          </div>
        </div>
      </ModalShell>

      <ModalShell open={active === "journal"} onClose={onClose} eyebrow="About Me" title="A Little Note">
        <div className="space-y-5 text-[#e6dddd]">
          <p className="text-base leading-8">
            I&apos;m <span className="text-[#f5f0ee]">{profile.name}</span>, an aspiring AI Developer and M.Sc. Artificial Intelligence student based in {profile.location}. I enjoy building intelligent applications and beautiful digital experiences that feel both useful and human.
          </p>
          <div>
            <p className="mb-3 text-xs tracking-[0.22em] text-[#c98bea] uppercase">Education</p>
            <div className="space-y-3">
              {profile.education.map((ed) => (
                <div key={ed.degree} className="rounded-xl border border-[#4a3f42] bg-[#221c1c] px-4 py-3">
                  <p className="font-medium text-[#f5f0ee]">{ed.degree}</p>
                  <p className="mt-1 text-sm text-[#cfc5c4]">{ed.school}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ModalShell>

      <ModalShell open={active === "book"} onClose={onClose} eyebrow="Learning & Technologies" title="Currently Building With">
        <div className="flex flex-wrap gap-3">
          {profile.skills.map((skill) => (
            <span key={skill} className="rounded-full border border-[#7a6280] bg-[#2a2326] px-4 py-2 text-sm text-[#f3ebf4]">
              {skill}
            </span>
          ))}
        </div>
        <p className="mt-6 text-sm leading-7 text-[#d2c8c8]">
          This shelf reflects real tools and areas I have used, studied, or explored. React and Next.js are currently being explored through this portfolio project.
        </p>
      </ModalShell>
    </>
  );
}
