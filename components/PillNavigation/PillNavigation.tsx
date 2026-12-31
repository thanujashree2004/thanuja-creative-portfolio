"use client";

import { Search, ArrowRight } from "lucide-react";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Creative Lab", href: "#creative-lab" },
  { label: "Resume", href: "#resume" },
];

export function PillNavigation() {
  return (
    <header className="sticky top-0 z-30 flex justify-center px-4 py-4 lg:pl-[224px]">
      <div className="flex w-full max-w-[1180px] items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-0 rounded-full border border-[#5a4f52] bg-[#2a2323]/92 px-1.5 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-md">
          <a
            href="#home"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c98bea] text-[15px] font-bold text-[#211a19]"
            aria-label="Go to home"
          >
            TS
          </a>
          <nav aria-label="Primary" className="hidden items-center md:flex">
            {links.map((link, i) => (
              <div key={link.label} className="flex items-center">
                {i > 0 && <span className="mx-1 h-5 w-px bg-[#5a5052]" aria-hidden="true" />}
                <a
                  href={link.href}
                  className="rounded-full px-5 py-2.5 text-[15px] text-[#f0eaea] transition-colors hover:text-[#d9b0f1]"
                >
                  {link.label}
                </a>
              </div>
            ))}
          </nav>
          <a href="#work" className="ml-1 rounded-full px-4 py-2.5 text-[15px] text-[#f0eaea] md:hidden">
            Menu
          </a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <label className="flex items-center gap-2 rounded-full border border-[#5a4f52] bg-[#2a2323]/80 px-4 py-2.5 text-[#c8bfbe]">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              placeholder="Search Projects"
              className="w-28 bg-transparent text-sm text-[#f5f0ee] placeholder:text-[#a89d9d] outline-none lg:w-36"
              aria-label="Search projects"
            />
          </label>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#c98bea] px-5 py-2.5 text-sm font-semibold text-[#211a19] transition-transform hover:-translate-y-0.5"
          >
            Let&apos;s Connect
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
