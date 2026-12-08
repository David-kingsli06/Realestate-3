"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "@/lib/motion-config";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveal elements on scroll with fade + 24px vertical translate, staggered 0.08s.
 * Respects prefers-reduced-motion by fading opacity only without transform.
 */
export function useRevealOnScroll(
  containerRef: RefObject<HTMLElement | null>,
  selector = "[data-reveal]"
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const isReduced = Boolean(context.conditions?.reduced);
        const targets = container.querySelectorAll<HTMLElement>(selector);
        if (!targets.length) return;

        gsap.fromTo(
          targets,
          {
            opacity: 0,
            y: isReduced ? 0 : MOTION_CONFIG.distance.revealY,
          },
          {
            opacity: 1,
            y: 0,
            duration: isReduced ? 0.25 : MOTION_CONFIG.duration.reveal,
            stagger: isReduced ? 0 : MOTION_CONFIG.stagger.reveal,
            ease: MOTION_CONFIG.easing.reveal,
            clearProps: "transform",
            scrollTrigger: {
              trigger: container,
              start: MOTION_CONFIG.scrollTrigger.revealStart,
              once: true,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [containerRef, selector]);
}

/**
 * Hero subtle parallax and slow scale-down as the user scrolls.
 */
export function useHeroParallax(
  sectionRef: RefObject<HTMLElement | null>,
  mediaRef: RefObject<HTMLElement | null>,
  contentRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const content = contentRef.current;
    if (!section || !media || !content) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        media,
        {
          scale: MOTION_CONFIG.scale.heroStart,
          y: 0,
        },
        {
          scale: MOTION_CONFIG.scale.heroEnd,
          y: MOTION_CONFIG.distance.heroParallaxY,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: MOTION_CONFIG.scrollTrigger.scrub,
          },
        }
      );

      gsap.to(content, {
        y: -36,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: MOTION_CONFIG.scrollTrigger.scrub,
        },
      });
    });

    return () => mm.revert();
  }, [sectionRef, mediaRef, contentRef]);
}

/**
 * Pinned Story section: pins while 3 text blocks (01, 02, 03) cross-fade
 * and shift vertically over the background. Updates active step via callback.
 * Disabled when prefers-reduced-motion is active.
 */
export function usePinnedStory(
  sectionRef: RefObject<HTMLElement | null>,
  blockRefs: RefObject<(HTMLElement | null)[]>,
  onStepChange: (stepIndex: number) => void
) {
  useEffect(() => {
    const section = sectionRef.current;
    const blocks = blockRefs.current?.filter((el): el is HTMLElement => el !== null) ?? [];
    if (!section || blocks.length < 2) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      blocks.forEach((block, index) => {
        gsap.set(block, {
          opacity: index === 0 ? 1 : 0,
          y: index === 0 ? 0 : MOTION_CONFIG.distance.storyShiftY,
          pointerEvents: index === 0 ? "auto" : "none",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${blocks.length * MOTION_CONFIG.scrollTrigger.pinnedStoryScrollPerStep}%`,
          pin: true,
          scrub: MOTION_CONFIG.scrollTrigger.scrub,
          onUpdate: (self) => {
            const idx = Math.min(
              blocks.length - 1,
              Math.floor(self.progress * blocks.length)
            );
            onStepChange(idx);
          },
        },
      });

      blocks.forEach((block, index) => {
        if (index === 0) return;
        const prev = blocks[index - 1];

        tl.to(prev, {
          opacity: 0,
          y: -MOTION_CONFIG.distance.storyShiftY,
          pointerEvents: "none",
          duration: 0.5,
          ease: MOTION_CONFIG.easing.pinned,
        }).to(
          block,
          {
            opacity: 1,
            y: 0,
            pointerEvents: "auto",
            duration: 0.5,
            ease: MOTION_CONFIG.easing.pinned,
          },
          "<0.15"
        );
      });
    });

    return () => mm.revert();
  }, [sectionRef, blockRefs, onStepChange]);
}

/**
 * Pinned "Your roots" section: two images cross-fade while heading and short line stay fixed.
 * Disabled when prefers-reduced-motion is active.
 */
export function usePinnedRoots(
  sectionRef: RefObject<HTMLElement | null>,
  secondImageRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const section = sectionRef.current;
    const secondImage = secondImageRef.current;
    if (!section || !secondImage) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(secondImage, { opacity: 0, scale: 1.04 });

      gsap.to(secondImage, {
        opacity: 1,
        scale: 1,
        ease: MOTION_CONFIG.easing.pinned,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${MOTION_CONFIG.scrollTrigger.pinnedRootsScrollVh}%`,
          pin: true,
          scrub: MOTION_CONFIG.scrollTrigger.scrub,
        },
      });
    });

    return () => mm.revert();
  }, [sectionRef, secondImageRef]);
}

/**
 * Pinned "View from above" horizontal scroll gallery driven by vertical scroll.
 * Disabled when prefers-reduced-motion is active.
 */
export function useHorizontalGallery(
  sectionRef: RefObject<HTMLElement | null>,
  trackRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () =>
            `+=${getScrollDistance() * MOTION_CONFIG.scrollTrigger.horizontalGalleryScrollMultiplier}`,
          pin: true,
          scrub: MOTION_CONFIG.scrollTrigger.scrub,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [sectionRef, trackRef]);
}

/**
 * Draws the 5-step installment plan progress line as it scrolls into view.
 */
export function useProgressLine(
  containerRef: RefObject<HTMLElement | null>,
  lineRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const isReduced = Boolean(context.conditions?.reduced);
        if (isReduced) {
          gsap.set(line, { scaleX: 1 });
          return;
        }

        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: MOTION_CONFIG.duration.progressLine,
            ease: MOTION_CONFIG.easing.reveal,
            scrollTrigger: {
              trigger: container,
              start: MOTION_CONFIG.scrollTrigger.revealStart,
              once: true,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [containerRef, lineRef]);
}

/**
 * Footer decorative trees rise slightly on scroll.
 */
export function useFooterTrees(
  footerRef: RefObject<HTMLElement | null>,
  leftTreeRef: RefObject<HTMLElement | null>,
  rightTreeRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const footer = footerRef.current;
    const leftTree = leftTreeRef.current;
    const rightTree = rightTreeRef.current;
    if (!footer || !leftTree || !rightTree) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        [leftTree, rightTree],
        { y: 24 },
        {
          y: MOTION_CONFIG.distance.footerTreeRiseY,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top bottom",
            end: "bottom bottom",
            scrub: MOTION_CONFIG.scrollTrigger.scrub,
          },
        }
      );
    });

    return () => mm.revert();
  }, [footerRef, leftTreeRef, rightTreeRef]);
}

/**
 * Staggered link reveal inside the full-screen menu overlay.
 */
export function useMenuOverlayAnimation(
  isOpen: boolean,
  overlayRef: RefObject<HTMLElement | null>,
  linkSelector = "[data-menu-link]"
) {
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const links = overlay.querySelectorAll<HTMLElement>(linkSelector);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.set(overlay, { pointerEvents: "auto" });
        gsap.fromTo(
          overlay,
          { opacity: 0 },
          {
            opacity: 1,
            duration: reduced ? 0.18 : MOTION_CONFIG.duration.overlayOpen,
            ease: MOTION_CONFIG.easing.overlay,
          }
        );
        gsap.fromTo(
          links,
          {
            opacity: 0,
            y: reduced ? 0 : MOTION_CONFIG.distance.overlayLinkY,
          },
          {
            opacity: 1,
            y: 0,
            duration: reduced ? 0.18 : MOTION_CONFIG.duration.overlayLink,
            stagger: reduced ? 0 : MOTION_CONFIG.stagger.overlayLinks,
            ease: MOTION_CONFIG.easing.overlay,
            delay: reduced ? 0 : 0.08,
            clearProps: "transform",
          }
        );
      } else {
        gsap.to(overlay, {
          opacity: 0,
          duration: reduced ? 0.15 : 0.3,
          ease: MOTION_CONFIG.easing.exit,
          onComplete: () => {
            gsap.set(overlay, { pointerEvents: "none" });
          },
        });
      }
    }, overlay);

    return () => ctx.revert();
  }, [isOpen, overlayRef, linkSelector]);
}

/**
 * Preloader slide-up exit reveal.
 */
export function usePreloaderExit(
  shouldExit: boolean,
  preloaderRef: RefObject<HTMLElement | null>,
  onComplete: () => void
) {
  useEffect(() => {
    const el = preloaderRef.current;
    if (!shouldExit || !el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: reduced ? 0 : -100,
        opacity: reduced ? 0 : 1,
        duration: reduced ? 0.25 : MOTION_CONFIG.duration.preloaderExit,
        ease: MOTION_CONFIG.easing.exit,
        onComplete,
      });
    }, el);

    return () => ctx.revert();
  }, [shouldExit, preloaderRef, onComplete]);
}
