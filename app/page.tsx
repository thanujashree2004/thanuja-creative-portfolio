import { SidebarProfile } from "@/components/SidebarProfile/SidebarProfile";
import { PillNavigation } from "@/components/PillNavigation/PillNavigation";
import { HeroDesk } from "@/components/HeroDesk/HeroDesk";
import { FeaturedProjects } from "@/components/FeaturedProjects/FeaturedProjects";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#211a19] text-[#f5f0ee]">
      <a href="#home" className="skip-link">Skip to content</a>
      <SidebarProfile />
      <div className="relative min-w-0">
        <PillNavigation />

        <div className="border-b border-[#3a3233] bg-[#1d1717]/75 px-5 py-3 lg:hidden">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c98bea] bg-[#2b2526] font-hand text-lg italic text-[#d9b0f1]">TS</div>
              <div>
                <p className="text-sm font-semibold text-[#f5f0ee]">Thanuja Shree G.</p>
                <p className="text-[11px] text-[#c8bfbe]">Aspiring AI Developer · Tiruchirappalli, Tamil Nadu, India</p>
              </div>
            </div>
            <a href="#contact" className="rounded-full bg-[#c98bea] px-4 py-2 text-xs font-semibold text-[#211a19]">Let&apos;s Connect</a>
          </div>
        </div>

        <main>
          <HeroDesk />
          <FeaturedProjects />
          <AboutSection />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
