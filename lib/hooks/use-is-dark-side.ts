"use client";

import { useTheme } from "next-themes";
import { useHydrated } from "@/lib/hooks/useHydrated";

/**
 * True only after mount when the secret dark-side theme is active.
 *
 * The theme lives in localStorage, so the server (and the first client render)
 * can never know it. Gating on useHydrated keeps the first client render identical
 * to the server HTML without triggering cascading setState effects.
 */
export function useIsDarkSide(): boolean {
  const { theme } = useTheme();
  const mounted = useHydrated();

  return mounted && theme === "dark-side";
}
