"use client";

import React, { createContext, useCallback, useContext, useSyncExternalStore } from "react";

interface AnimationContextType {
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
  toggleAnimations: () => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

const STORAGE_KEY = "ruivalente_block_animations";
const ANIMATION_CHANGE_EVENT = "ruivalente:animation-change";

function subscribeAnimations(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener("storage", onStorage);
  window.addEventListener(ANIMATION_CHANGE_EVENT, callback);
  mq.addEventListener("change", callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(ANIMATION_CHANGE_EVENT, callback);
    mq.removeEventListener("change", callback);
  };
}

function getAnimationsSnapshot(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      return stored === "true";
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
  } catch {
    // Ignore localStorage read errors
  }
  return true;
}

function getAnimationsServerSnapshot(): boolean {
  return true;
}

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const animationsEnabled = useSyncExternalStore(
    subscribeAnimations,
    getAnimationsSnapshot,
    getAnimationsServerSnapshot
  );

  const setAnimationsEnabled = useCallback((enabled: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "true" : "false");
      window.dispatchEvent(new Event(ANIMATION_CHANGE_EVENT));
    } catch {
      // Ignore localStorage write errors
    }
  }, []);

  const toggleAnimations = useCallback(() => {
    setAnimationsEnabled(!animationsEnabled);
  }, [animationsEnabled, setAnimationsEnabled]);

  return (
    <AnimationContext.Provider
      value={{
        animationsEnabled,
        setAnimationsEnabled,
        toggleAnimations,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimation(): AnimationContextType {
  const context = useContext(AnimationContext);
  if (!context) {
    return {
      animationsEnabled: true,
      setAnimationsEnabled: () => {},
      toggleAnimations: () => {},
    };
  }
  return context;
}
