import { Mail, Globe, ArrowRight, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";

export function ContactSection() {
  return (
    <section id="contact" className="px-5 pb-14 sm:px-8 lg:pl-[248px]" aria-label="Contact">
      <div className="mx-auto max-w-[1400px] rounded-[28px] border border-[#4a3f42] bg-[linear-gradient(180deg,#2d2627_0%,#241d1d_100%)] p-7 sm:p-10">
        <p className="text-xs font-medium tracking-[0.26em] text-[#c98bea] uppercase">Contact</p>
        <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-hand text-5xl italic text-[#f5f0ee] sm:text-6xl">Let&apos;s build something meaningful.</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#d7cdcc]">
              Open to opportunities, collaborations, and creative projects. I&apos;d love to connect.
            </p>
            <p className="mt-4 inline-flex rounded-full border border-[#7d6a84] bg-[#2a2325] px-4 py-2 text-sm text-[#f0e8ea]">
              {profile.availability}
            </p>
          </div>
          <a
            href={profile.emailHref}
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#c98bea] px-6 py-3.5 text-sm font-semibold text-[#211a19] transition-transform hover:-translate-y-0.5"
          >
            Say Hello <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.emailHref} className="inline-flex items-center gap-2 rounded-full border border-[#6a5965] px-4 py-2.5 text-sm text-[#f5f0ee] hover:bg-[#352d30]">
            <Mail size={16} className="text-[#c98bea]" aria-hidden="true" />Email
          </a>
          <a href={profile.whatsappHref} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-[#6a5965] px-4 py-2.5 text-sm text-[#f5f0ee] hover:bg-[#352d30]">
            <MessageCircle size={16} className="text-[#c98bea]" aria-hidden="true" />WhatsApp
          </a>
          <a href={profile.githubHref} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-[#6a5965] px-4 py-2.5 text-sm text-[#f5f0ee] hover:bg-[#352d30]">
            <Globe size={16} className="text-[#c98bea]" aria-hidden="true" />GitHub
          </a>
          <a href={profile.linkedinHref} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-[#6a5965] px-4 py-2.5 text-sm text-[#f5f0ee] hover:bg-[#352d30]">
            <Globe size={16} className="text-[#c98bea]" aria-hidden="true" />LinkedIn
          </a>
        </div>
        <footer className="mt-10 border-t border-[#4a3f42] pt-5 text-sm text-[#bcaeb4]">
          <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js, TypeScript, Tailwind CSS, and GSAP.</p>
        </footer>
      </div>
    </section>
  );
}
