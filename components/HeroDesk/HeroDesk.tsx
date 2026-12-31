"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { ArrowDown, Send, Sparkles } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { profile } from "@/data/profile";
import { deskObjects, type DeskObjectConfig, type InteractionId } from "@/data/deskObjects";
import { useDeskMode } from "@/hooks/useDeskMode";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ModeToggle } from "@/components/ModeToggle/ModeToggle";
import { DeskObject } from "@/components/DeskObject/DeskObject";
import { InteractiveModals } from "@/components/InteractiveModals/InteractiveModals";

type ModalId = Exclude<InteractionId, "none" | "lamp" | "camera">;

export function HeroDesk() {
  const root = useRef<HTMLDivElement>(null);
  const { mode, setMode } = useDeskMode();
  const reduced = useReducedMotion();
  const [lampOn, setLampOn] = useState(false);
  const [cameraFlash, setCameraFlash] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);

  const objects = useMemo(() => deskObjects, []);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (reduced) return;
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.from("[data-hero='eyebrow']", { y: 12, opacity: 0, duration: 0.5 })
        .from("[data-hero='name']", { y: 26, opacity: 0, duration: 0.8 }, "-=0.2")
        .from("[data-hero='underline']", { scaleX: 0, opacity: 0, transformOrigin: "left center", duration: 0.6 }, "-=0.35")
        .from("[data-hero='intro']", { y: 18, opacity: 0, duration: 0.6 }, "-=0.3")
        .from("[data-hero='chip']", { y: 14, opacity: 0, stagger: 0.08, duration: 0.4 }, "-=0.25")
        .from("[data-hero='cta']", { y: 14, opacity: 0, stagger: 0.08, duration: 0.45 }, "-=0.2")
        .from("[data-desk-object]", { opacity: 0, scale: 0.92, stagger: 0.03, duration: 0.5 }, "-=0.55");
    },
    { scope: root, dependencies: [reduced] }
  );

  useGSAP(
    () => {
      ensureGsapRegistered();
      const targets = gsap.utils.toArray<HTMLElement>("[data-desk-object]");
      if (targets.length === 0) return;
      if (reduced) {
        targets.forEach((el) => {
          const id = el.dataset.deskObject;
          const item = objects.find((o) => o.id === id);
          if (!item) return;
          const t = mode === "chaos" ? item.chaos : item.clean;
          gsap.set(el, {
            left: `${(t.x / 1672) * 100}%`,
            top: `${(t.y / 941) * 100}%`,
            width: `${(t.w / 1672) * 100}%`,
            height: `${(t.h / 941) * 100}%`,
            rotation: t.rotate,
            scale: t.scale ?? 1,
            zIndex: t.z,
          });
        });
        return;
      }
      targets.forEach((el) => {
        const id = el.dataset.deskObject;
        const item = objects.find((o) => o.id === id);
        if (!item) return;
        const t = mode === "chaos" ? item.chaos : item.clean;
        gsap.to(el, {
          left: `${(t.x / 1672) * 100}%`,
          top: `${(t.y / 941) * 100}%`,
          width: `${(t.w / 1672) * 100}%`,
          height: `${(t.h / 941) * 100}%`,
          rotation: t.rotate,
          scale: t.scale ?? 1,
          zIndex: t.z,
          duration: 0.9,
          ease: "power3.inOut",
          overwrite: "auto",
        });
      });
    },
    { scope: root, dependencies: [mode, reduced, objects] }
  );

  const handleActivate = useCallback((item: DeskObjectConfig) => {
    if (item.interaction === "lamp") {
      setLampOn((v) => !v);
      return;
    }
    if (item.interaction === "camera") {
      setCameraFlash(true);
      window.setTimeout(() => setCameraFlash(false), 650);
      return;
    }
    if (item.interaction !== "none") setActiveModal(item.interaction as ModalId);
  }, []);

  return (
    <section ref={root} id="home" className="relative px-3 pt-2 pb-2 sm:px-6 lg:pl-[224px]" aria-label="Hero desk">
      <div className="mx-auto max-w-[1500px]">
        <div className="desk-stage" id="desk-stage">
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute top-[12%] left-[12%] text-[#d9b0f1]/70" aria-hidden="true">✦</div>
            <div className="absolute top-[24%] right-[16%] text-[#d9b0f1]/70" aria-hidden="true">✦</div>
            <div className="absolute bottom-[18%] left-[18%] text-[#d9b0f1]/50" aria-hidden="true">♡</div>
            <div className="absolute top-[34%] right-[24%] h-10 w-24 rounded-t-full border-t border-[#c98bea]/30" aria-hidden="true" />
          </div>

          {lampOn && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[20%] top-[6%] z-[5] h-[42%] w-[32%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,223,163,0.28)_0%,rgba(255,204,120,0.12)_35%,rgba(255,204,120,0)_72%)] blur-2xl"
            />
          )}

          <div className="relative z-30 mx-auto flex max-w-[760px] flex-col items-center px-4 pt-[118px] text-center sm:pt-[138px] lg:pt-[150px]">
            <p data-hero="eyebrow" className="mb-4 text-xs font-medium tracking-[0.34em] text-[#c98bea] uppercase">
              Creative Portfolio
            </p>

            <div className="relative inline-block">
              <span className="absolute -left-10 top-8 hidden h-px w-10 bg-[#f5f0ee]/75 sm:block" aria-hidden="true" />
              <h1 data-hero="name" className="font-hand text-[72px] leading-[0.9] font-medium tracking-[-0.02em] text-[#f5f0ee] italic sm:text-[96px] lg:text-[118px]">
                Thanuja Shree
              </h1>
              <svg
                data-hero="underline"
                className="absolute -bottom-2 left-[48%] h-8 w-[52%] -translate-x-1/2 text-[#c98bea] sm:-bottom-3 sm:h-10"
                viewBox="0 0 260 40"
                fill="none"
                aria-hidden="true"
              >
                <path d="M6 24C58 14 126 10 188 16C206 18 224 22 242 18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <span className="absolute -right-4 -top-2 text-2xl text-[#c98bea] sm:-right-8 sm:top-2 sm:text-3xl" aria-hidden="true">♡</span>
            </div>

            <p data-hero="intro" className="mt-10 max-w-[560px] text-[20px] leading-9 text-[#f5f0ee] sm:text-[28px] sm:leading-[1.45]">
              {profile.heroIntroLead}
              <span className="text-[#c98bea]">{profile.heroIntroHighlightA}</span>
              {profile.heroIntroMid}
              <br />
              <span className="text-[#c98bea]">{profile.heroIntroHighlightB}</span>
              {profile.heroIntroTail}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {profile.focusChips.map((chip) => (
                <span
                  key={chip}
                  data-hero="chip"
                  className="inline-flex items-center gap-2 rounded-full border border-[#7d6a84] bg-[#2a2325]/55 px-5 py-2.5 text-sm text-[#f5f0ee] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <Sparkles size={14} className="text-[#c98bea]" aria-hidden="true" />
                  {chip}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                data-hero="cta"
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#c98bea] px-7 py-3.5 text-[15px] font-semibold text-[#211a19] transition-transform hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a
                data-hero="cta"
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#b686cf] bg-transparent px-7 py-3.5 text-[15px] font-semibold text-[#f5f0ee] transition-colors hover:bg-[#352d31]"
              >
                Let&apos;s Connect
                <Send size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10">
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
            <p className="mt-3 text-xs text-[#bcaeb4]">
              {mode === "chaos" ? "Chaos mode: creative desk energy." : "Clean mode: organized and calm."}
            </p>
          </div>

          <div className="absolute inset-0 z-20 hidden lg:block">
            {objects.map((item) => (
              <DeskObject
                key={item.id}
                item={item}
                transform={mode === "chaos" ? item.chaos : item.clean}
                onActivate={handleActivate}
                lampOn={lampOn}
              />
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 px-1 sm:grid-cols-3 lg:hidden">
            {objects.filter((o) => ["crt-monitor", "sketchbook", "journal", "project-polaroid", "headphones", "purple-book"].includes(o.id)).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleActivate(item)}
                className="rounded-2xl border border-[#4a3f42] bg-[#2b2425]/70 p-3 text-left transition-colors hover:bg-[#352d30]"
              >
                <div className="mx-auto h-28 w-full max-w-[160px]">
                  <div className="relative h-full w-full">
                    {/* simplified mobile visual */}
                    <div className="flex h-full items-center justify-center rounded-xl bg-[#211a1a]/50 text-2xl text-[#d9b0f1]">✦</div>
                  </div>
                </div>
                <p className="mt-2 text-center text-xs text-[#ddd3d2]">{item.label}</p>
                <p className="mt-1 text-center text-[10px] text-[#bcaeb4]">{item.interaction === "none" ? "Decor" : "Tap to open"}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-2 flex max-w-[900px] items-center justify-center gap-3 px-4 text-center text-[11px] text-[#a89d9d] lg:hidden">
          <span>Desk objects are simplified on small screens for readability. Use a larger screen for the full desk composition.</span>
        </div>
      </div>

      {cameraFlash && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[140] bg-[#fff8ef]/70" />
      )}

      <InteractiveModals active={activeModal} onClose={() => setActiveModal(null)} />
    </section>
  );
}
