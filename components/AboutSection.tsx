import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="about" className="px-5 py-16 sm:px-8 lg:pl-[248px]" aria-label="About">
      <div className="mx-auto grid max-w-[1400px] gap-8 rounded-[28px] border border-[#4a3f42] bg-[#292324]/55 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs font-medium tracking-[0.26em] text-[#c98bea] uppercase">About</p>
          <h2 className="mt-3 font-hand text-5xl italic text-[#f5f0ee] sm:text-6xl">
            Designing with logic, building with heart.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#ddd3d2]">{profile.intro}</p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#cfc5c4]">
            I enjoy combining AI and programming, practical project development, web development, UI/UX and visual design, and creative drawing into work that feels thoughtful and useful.
          </p>
          <p className="mt-4 text-sm text-[#c9a4da]">{profile.exploringNote}</p>

          <div className="mt-8 space-y-5" id="resume">
            <p className="text-xs font-medium tracking-[0.22em] text-[#c98bea] uppercase">Skills & Technologies</p>
            {profile.skillCategories.map((category) => (
              <div key={category.title}>
                <p className="mb-2 text-sm font-medium text-[#f5f0ee]">{category.title}</p>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#65545f] bg-[#221c1d] px-3 py-1.5 text-xs text-[#efe7e8]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="creative-lab" className="rounded-2xl border border-[#4a3f42] bg-[#211a1a] p-6">
          <p className="text-xs font-medium tracking-[0.24em] text-[#c98bea] uppercase">Education</p>
          <div className="mt-4 space-y-4">
            {profile.education.map((ed) => (
              <div key={ed.degree} className="border-b border-[#3d3436] pb-4 last:border-0 last:pb-0">
                <p className="text-lg font-medium text-[#f5f0ee]">{ed.degree}</p>
                <p className="mt-1 text-sm leading-6 text-[#cfc5c4]">{ed.school}</p>
                <p className="mt-1 text-xs tracking-[0.12em] text-[#c9a4da] uppercase">{ed.period}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-dashed border-[#6a5965] bg-[#2a2325] px-4 py-4">
            <p className="text-sm font-medium text-[#f5f0ee]">Resume</p>
            <p className="mt-2 text-sm leading-6 text-[#d8cdcc]">
              Resume PDF/link placeholder — add the final resume file or URL here later.
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-[#4a3f42] bg-[#2a2325] px-4 py-4">
            <p className="text-sm font-medium text-[#f5f0ee]">Currently exploring</p>
            <p className="mt-2 text-sm leading-6 text-[#d8cdcc]">
              React and Next.js through hands-on portfolio building (learning in progress, not presented as professional work experience).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
