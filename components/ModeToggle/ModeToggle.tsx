"use client";

import { Sparkles, Sun } from "lucide-react";
import type { DeskMode } from "@/hooks/useDeskMode";

type Props = {
  mode: DeskMode;
  onChange: (mode: DeskMode) => void;
};

export function ModeToggle({ mode, onChange }: Props) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-[#8a6a90] bg-[#241d1d]/70 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
      role="radiogroup"
      aria-label="Desk arrangement mode"
    >
      <button
        type="button"
        role="radio"
        aria-checked={mode === "chaos"}
        onClick={() => onChange("chaos")}
        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
          mode === "chaos"
            ? "bg-[#c98bea] text-[#211a19]"
            : "text-[#f5f0ee] hover:bg-[#3a3233]"
        }`}
      >
        <Sparkles size={15} aria-hidden="true" />
        Chaos Mode
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={mode === "clean"}
        onClick={() => onChange("clean")}
        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
          mode === "clean"
            ? "bg-[#c98bea] text-[#211a19]"
            : "text-[#f5f0ee] hover:bg-[#3a3233]"
        }`}
      >
        <Sun size={15} aria-hidden="true" />
        Clean Mode
      </button>
    </div>
  );
}
