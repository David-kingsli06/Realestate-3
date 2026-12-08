/**
 * Centralized GSAP & Lenis motion configuration.
 * Adjust these values to match the reference screen recording.
 */
export const MOTION_CONFIG = {
  easing: {
    reveal: "power3.out",
    pinned: "power2.inOut",
    overlay: "power3.out",
    exit: "power2.inOut",
  },
  video: {
    /** Hero intro video speed (1 = original). Lower = slower reveal. */
    heroPlaybackRate: 0.8,
  },
  duration: {
    reveal: 0.85,
    preloaderExit: 0.9,
    preloaderCounterTick: 0.04,
    overlayOpen: 0.55,
    overlayLink: 0.55,
    locationSwap: 0.32,
    progressLine: 1.1,
    /** Safety cap (s): scroll never stays locked longer than this if the intro video stalls. */
    heroIntroMaxLock: 24,
  },
  stagger: {
    reveal: 0.08,
    overlayLinks: 0.05,
    timelineSteps: 0.08,
  },
  distance: {
    revealY: 24,
    overlayLinkY: 20,
    storyShiftY: 32,
    footerTreeRiseY: -56,
    heroParallaxY: 90,
  },
  scale: {
    heroStart: 1.08,
    heroEnd: 1.0,
    teaserHover: 1.03,
    buttonPress: 0.97,
  },
  scrollTrigger: {
    scrub: 1,
    revealStart: "top 84%",
    pinnedStoryScrollPerStep: 110, // vh per step
    pinnedRootsScrollVh: 160,
    horizontalGalleryScrollMultiplier: 1,
  },
  lenis: {
    duration: 1.25,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5,
  },
} as const;
