"use client";

import { Mail, MapPin, Globe, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const socialIcon = {
  GitHub: Globe,
  LinkedIn: Globe,
  WhatsApp: MessageCircle,
  Email: Mail,
} as const;

export function SidebarProfile() {
  return (
    <aside
      className="fixed top-0 left-0 z-40 hidden h-screen w-[200px] flex-col border-r border-[#3a3332] bg-[#292526] px-5 py-7 lg:flex"
      aria-label="Profile sidebar"
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <div className="flex h-[124px] w-[124px] items-center justify-center rounded-full border-2 border-[#c98bea] bg-[radial-gradient(circle_at_35%_30%,#5a4f52_0%,#342d2e_70%)] text-[#d9b0f1] shadow-[0_0_0_5px_rgba(201,139,234,0.08)]">
            <span className="font-hand text-4xl italic">TS</span>
          </div>
          <span className="absolute -top-1 right-1 text-[#d9b0f1]" aria-hidden="true">✦</span>
          <span className="absolute -right-3 top-6 text-xs text-[#d9b0f1]" aria-hidden="true">✦</span>
        </div>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#4a4244] bg-[#221d1d] px-3 py-1.5 text-[11px] text-[#f5f0ee]">
          <span className="h-2 w-2 rounded-full bg-[#7fdc8a]" aria-hidden="true" />
          {profile.availability}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-[19px] font-semibold leading-tight text-[#f5f0ee]">{profile.name}</p>
        <p className="mt-1 text-[13px] leading-5 text-[#c8bfbe]">
          {profile.roleLines[0]}
          <br />
          {profile.roleLines[1]}
        </p>
        <p className="mt-3 flex items-center gap-2 text-[12px] text-[#c8bfbe]">
          <MapPin size={13} className="text-[#c98bea]" aria-hidden="true" />
          {profile.location}
        </p>
      </div>

      <div className="my-5 h-px bg-[#4a4244]" />

      <div className="space-y-3 text-[12px] text-[#c8bfbe]">
        {profile.education.map((ed) => (
          <p key={ed.degree} className="leading-5">
            <span className="block text-[#f5f0ee]">{ed.degree}</span>
            {ed.school}
            <span className="block text-[#a89d9d]">{ed.period}</span>
          </p>
        ))}
      </div>

      <div className="my-5 h-px bg-[#4a4244]" />

      <nav aria-label="Sidebar navigation" className="space-y-1.5">
        {navItems.map((item, i) => (
          <a
            key={item.label}
            href={item.href}
            className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-[14px] transition-colors ${
              i === 0
                ? "bg-[#c98bea] text-[#211a19] font-medium"
                : "text-[#d6cecd] hover:bg-[#352f30] hover:text-[#f5f0ee]"
            }`}
          >
            <span className="w-4 text-center text-[12px]" aria-hidden="true">
              {i === 0 ? "⌂" : i === 1 ? "◌" : i === 2 ? "◫" : "✉"}
            </span>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="mt-auto flex items-center gap-4 pt-8 text-[#d6cecd]">
        {profile.socials.map((social) => {
          const Icon = socialIcon[social.label as keyof typeof socialIcon] ?? Mail;
          return (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="transition-colors hover:text-[#c98bea]"
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noreferrer noopener" : undefined}
            >
              <Icon size={18} />
            </a>
          );
        })}
      </div>
      <div className="pointer-events-none mt-4 text-4xl text-[#c98bea]/50" aria-hidden="true">
        ❀
      </div>
    </aside>
  );
}
