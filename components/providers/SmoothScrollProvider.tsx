"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { SITE_CONTENT, type Locale, type SiteContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  content: SiteContent;
  scrollTo: (target: string | HTMLElement) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  isPreloaderDone: boolean;
  setIsPreloaderDone: (done: boolean) => void;
  setIsIntroLocked: (locked: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const [isIntroLocked, setIsIntroLocked] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: MOTION_CONFIG.lenis.duration,
      smoothWheel: MOTION_CONFIG.lenis.smoothWheel,
      wheelMultiplier: MOTION_CONFIG.lenis.wheelMultiplier,
      touchMultiplier: MOTION_CONFIG.lenis.touchMultiplier,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isMenuOpen || !isPreloaderDone || isIntroLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isMenuOpen, isPreloaderDone, isIntroLocked]);

  // Hard lock (wheel, touch, keyboard, scrollbar) while the intro video plays.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("overflow-hidden", isIntroLocked);
    return () => root.classList.remove("overflow-hidden");
  }, [isIntroLocked]);

  const scrollTo = useCallback((target: string | HTMLElement) => {
    setIsMenuOpen(false);
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.start();
      lenis.scrollTo(target, { offset: 0 });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "auto" });
    } else {
      target.scrollIntoView({ behavior: "auto" });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        locale,
        setLocale,
        content: SITE_CONTENT[locale],
        scrollTo,
        isMenuOpen,
        setIsMenuOpen,
        isPreloaderDone,
        setIsPreloaderDone,
        setIsIntroLocked,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSiteContext(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useSiteContext must be used inside SmoothScrollProvider");
  }
  return ctx;
}
