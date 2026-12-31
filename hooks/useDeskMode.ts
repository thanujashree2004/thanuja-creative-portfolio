"use client";

import { useCallback, useState } from "react";

export type DeskMode = "chaos" | "clean";

export function useDeskMode() {
  const [mode, setMode] = useState<DeskMode>(() => {
    if (typeof window === "undefined") return "chaos";
    const stored = window.localStorage.getItem("desk-mode");
    return stored === "clean" ? "clean" : "chaos";
  });

  const setAndStore = useCallback((next: DeskMode) => {
    setMode(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("desk-mode", next);
    }
  }, []);

  const toggle = useCallback(() => {
    setMode((m) => {
      const next = m === "chaos" ? "clean" : "chaos";
      if (typeof window !== "undefined") window.localStorage.setItem("desk-mode", next);
      return next;
    });
  }, []);

  return { mode, setMode: setAndStore, toggle };
}
