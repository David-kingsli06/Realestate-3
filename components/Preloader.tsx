"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { usePreloaderExit } from "@/lib/use-gsap-animations";
import { MOTION_CONFIG } from "@/lib/motion-config";

export function Preloader() {
  const { content, isPreloaderDone, setIsPreloaderDone } = useSiteContext();
  const [displayPercent, setDisplayPercent] = useState(0);
  const [shouldExit, setShouldExit] = useState(false);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const counterState = useRef({ value: 0 });

  const handleExitComplete = useCallback(() => {
    setIsPreloaderDone(true);
  }, [setIsPreloaderDone]);

  usePreloaderExit(shouldExit, preloaderRef, handleExitComplete);

  useEffect(() => {
    if (isPreloaderDone) return;

    let cancelled = false;
    const eagerImages = Array.from(document.images).filter(
      (img) => img.loading !== "lazy"
    );

    const heroVideo = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? null
      : document.querySelector<HTMLVideoElement>("video[data-hero-video]");

    const totalAssets = Math.max(1, eagerImages.length + 1 + (heroVideo ? 1 : 0)); // +1 fonts
    let loadedAssets = 0;

    const tweenTo = (targetPercent: number) => {
      if (cancelled) return;
      gsap.to(counterState.current, {
        value: targetPercent,
        duration: 0.35,
        ease: "power2.out",
        onUpdate: () => {
          if (!cancelled) {
            setDisplayPercent(Math.round(counterState.current.value));
          }
        },
        onComplete: () => {
          if (!cancelled && targetPercent >= 100) {
            setTimeout(() => {
              if (!cancelled) setShouldExit(true);
            }, 140);
          }
        },
      });
    };

    const markOneLoaded = () => {
      loadedAssets += 1;
      const pct = Math.min(100, Math.round((loadedAssets / totalAssets) * 100));
      tweenTo(pct);
    };

    eagerImages.forEach((img) => {
      if (img.complete) {
        markOneLoaded();
      } else {
        const onDone = () => {
          img.removeEventListener("load", onDone);
          img.removeEventListener("error", onDone);
          markOneLoaded();
        };
        img.addEventListener("load", onDone);
        img.addEventListener("error", onDone);
      }
    });

    if (heroVideo) {
      if (heroVideo.readyState >= 2) {
        markOneLoaded();
      } else {
        const onVideoDone = () => {
          heroVideo.removeEventListener("loadeddata", onVideoDone);
          heroVideo.removeEventListener("error", onVideoDone);
          markOneLoaded();
        };
        heroVideo.addEventListener("loadeddata", onVideoDone);
        heroVideo.addEventListener("error", onVideoDone);
      }
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(markOneLoaded).catch(markOneLoaded);
    } else {
      markOneLoaded();
    }

    // Safety fallback if any browser image event stalls
    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled) tweenTo(100);
    }, MOTION_CONFIG.duration.preloaderCounterTick * 1000 * 60);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, [isPreloaderDone]);

  if (isPreloaderDone) return null;

  return (
    <div
      ref={preloaderRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Arbor Residence"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-forest-deep px-6 py-8 text-ivory md:px-12 md:py-10 lg:px-16"
    >
      <div className="flex items-center justify-between">
        <span className="font-sans text-xs uppercase tracking-label text-gold-soft">
          {content.preloader.label}
        </span>
        <span className="font-sans text-xs uppercase tracking-label text-ivory/60">
          {content.brand.address}
        </span>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between border-b border-ivory/15 pb-6">
          <p className="font-serif text-3xl font-light tracking-editorial text-ivory md:text-5xl">
            {content.brand.tagline}
          </p>
          <span className="font-serif text-5xl font-light tabular-nums tracking-editorial text-gold md:text-7xl">
            {displayPercent}%
          </span>
        </div>

        <div className="h-px w-full overflow-hidden bg-ivory/15">
          <div
            className="h-full origin-left bg-gold transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${displayPercent / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
