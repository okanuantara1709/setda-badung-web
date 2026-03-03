"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

type A11yState = {
  fontSize: number;
  contrast: boolean;
  grayscale: boolean;
  dyslexia: boolean;
  spacing: boolean;
  highlightLinks: boolean;
  noAnimation: boolean;
  bigCursor: boolean;
  readingGuide: boolean;
};

const DEFAULT: A11yState = {
  fontSize: 2,
  contrast: false,
  grayscale: false,
  dyslexia: false,
  spacing: false,
  highlightLinks: false,
  noAnimation: false,
  bigCursor: false,
  readingGuide: false,
};

const STORAGE_KEY = "setda-a11y";
const FONT_SIZES = [80, 90, 100, 110, 120] as const;

type A11yContext = A11yState & {
  setFontSize: (level: number) => void;
  toggle: (key: keyof Omit<A11yState, "fontSize">) => void;
  resetAll: () => void;
  isModified: boolean;
};

const Ctx = createContext<A11yContext | null>(null);

export function useAccessibility() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAccessibility must be used within AccessibilityProvider");
  return ctx;
}

function applyClasses(state: A11yState) {
  const el = document.documentElement;

  FONT_SIZES.forEach((_, i) => el.classList.remove(`a11y-font-${i}`));
  el.classList.add(`a11y-font-${state.fontSize}`);

  const toggleMap: [keyof Omit<A11yState, "fontSize">, string][] = [
    ["contrast", "a11y-contrast"],
    ["grayscale", "a11y-grayscale"],
    ["dyslexia", "a11y-dyslexia"],
    ["spacing", "a11y-spacing"],
    ["highlightLinks", "a11y-links"],
    ["noAnimation", "a11y-no-animation"],
    ["bigCursor", "a11y-big-cursor"],
  ];

  toggleMap.forEach(([key, cls]) => {
    el.classList.toggle(cls, state[key]);
  });
}

export default function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<A11yState>(DEFAULT);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        const merged = { ...DEFAULT, ...saved };
        setState(merged);
        applyClasses(merged);
      } else {
        applyClasses(DEFAULT);
      }
    } catch {
      applyClasses(DEFAULT);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    applyClasses(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const setFontSize = useCallback((level: number) => {
    const clamped = Math.max(0, Math.min(FONT_SIZES.length - 1, level));
    setState((s) => ({ ...s, fontSize: clamped }));
  }, []);

  const toggle = useCallback((key: keyof Omit<A11yState, "fontSize">) => {
    setState((s) => ({ ...s, [key]: !s[key] }));
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT);
  }, []);

  const isModified =
    state.fontSize !== DEFAULT.fontSize ||
    state.contrast !== DEFAULT.contrast ||
    state.grayscale !== DEFAULT.grayscale ||
    state.dyslexia !== DEFAULT.dyslexia ||
    state.spacing !== DEFAULT.spacing ||
    state.highlightLinks !== DEFAULT.highlightLinks ||
    state.noAnimation !== DEFAULT.noAnimation ||
    state.bigCursor !== DEFAULT.bigCursor ||
    state.readingGuide !== DEFAULT.readingGuide;

  return (
    <Ctx.Provider
      value={{
        ...state,
        setFontSize,
        toggle,
        resetAll,
        isModified,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
