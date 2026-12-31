"use client";

import type { CSSProperties } from "react";
import type { DeskObjectConfig, DeskTransform } from "@/data/deskObjects";
import { DeskVisual } from "./DeskVisual";

type Props = {
  item: DeskObjectConfig;
  transform: DeskTransform;
  onActivate: (item: DeskObjectConfig) => void;
  lampOn?: boolean;
};

export function DeskObject({ item, transform, onActivate, lampOn }: Props) {
  const interactive = item.interaction !== "none";
  const style: CSSProperties = {
    position: "absolute",
    left: `${(transform.x / 1672) * 100}%`,
    top: `${(transform.y / 941) * 100}%`,
    width: `${(transform.w / 1672) * 100}%`,
    height: `${(transform.h / 941) * 100}%`,
    transform: `rotate(${transform.rotate}deg) scale(${transform.scale ?? 1})`,
    transformOrigin: "center center",
    zIndex: transform.z,
  };

  const common = "desk-object group absolute select-none transition-[filter] duration-300";
  const inner = (
    <>
      <div className={`h-full w-full ${interactive ? "cursor-pointer transition-transform duration-300 group-hover:-translate-y-1 group-hover:drop-shadow-[0_16px_18px_rgba(0,0,0,0.28)] group-focus-visible:-translate-y-1" : ""}`}>
        <DeskVisual kind={item.kind} />
      </div>
      {item.interaction === "lamp" && lampOn && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[55%] top-[35%] h-[180%] w-[180%] rounded-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,226,170,0.55)_0%,rgba(255,204,120,0.22)_28%,rgba(255,204,120,0.0)_68%)] blur-2xl"
        />
      )}
      {interactive && (
        <span className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#211a19]/80 px-2 py-0.5 text-[10px] tracking-wide text-[#d9b0f1] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          {item.label}
        </span>
      )}
    </>
  );

  if (interactive) {
    return (
      <button
        type="button"
        data-desk-object={item.id}
        style={style}
        className={common}
        aria-label={item.ariaLabel}
        aria-haspopup={item.interaction === "lamp" || item.interaction === "camera" ? undefined : "dialog"}
        onClick={() => onActivate(item)}
      >
        {inner}
      </button>
    );
  }

  return (
    <div data-desk-object={item.id} style={style} className={common} aria-hidden="true">
      {inner}
    </div>
  );
}
