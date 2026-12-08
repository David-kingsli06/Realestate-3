"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { useHeroParallax } from "@/lib/use-gsap-animations";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const MOBILE_QUERY = "(max-width: 767px)";

function useMediaQuery(query: string, serverValue: boolean) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export function HeroSection() {
  const { content, scrollTo, setIsIntroLocked, isPreloaderDone } =
    useSiteContext();
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // No video for reduced-motion visitors; the hero image stays.
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY, true);
  const isMobile = useMediaQuery(MOBILE_QUERY, false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  const videoSrc = prefersReducedMotion
    ? undefined
    : isMobile
      ? content.hero.videoMobile
      : content.hero.videoDesktop;

  // The first frame may already be decoded before React attaches its handler.
  useEffect(() => {
    const video = videoRef.current;
    if (video && video.readyState >= 2) setVideoReady(true);
  }, [videoSrc]);

  // Scrolling stays locked until the intro video ends (with a safety cap).
  useEffect(() => {
    if (!videoSrc) return;
    setIsIntroLocked(true);
    return () => setIsIntroLocked(false);
  }, [videoSrc, setIsIntroLocked]);

  // The video starts only once the preloader curtain has fully lifted.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc || !isPreloaderDone) return;
    video.playbackRate = MOTION_CONFIG.video.heroPlaybackRate;
    video.play().catch(() => {
      setVideoFailed(true);
      setIsIntroLocked(false);
    });
    const cap = window.setTimeout(() => {
      setVideoEnded(true);
      setIsIntroLocked(false);
    }, MOTION_CONFIG.duration.heroIntroMaxLock * 1000);
    return () => window.clearTimeout(cap);
  }, [videoSrc, isPreloaderDone, setIsIntroLocked]);

  // Pause the video while the hero is off screen.
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || !videoSrc) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // The reveal plays once; coming back to the top must not replay it.
          if (!video.ended && isPreloaderDone) video.play().catch(() => {});
        } else {
          video.pause();
          setIsIntroLocked(false); // e.g. page restored mid-scroll
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [videoSrc, isPreloaderDone, setIsIntroLocked]);

  // A pale hero video needs dark text and no dark overlay while it is playing.
  const expectsVideo =
    Boolean(videoSrc) && !videoFailed && content.hero.videoTone === "light";
  const lightOnVideo = expectsVideo;

  // Text waits for the reveal to finish, then sits on a frosted panel.
  const textHidden = expectsVideo && !videoEnded;
  const textPanel = lightOnVideo && videoEnded;

  useHeroParallax(sectionRef, mediaRef, contentRef);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative flex min-h-screen w-full items-center justify-center overflow-hidden transition-colors duration-700 ease-out ${
        lightOnVideo ? "bg-ivory text-forest-deep" : "bg-forest-deep text-ivory"
      }`}
    >
      <div ref={mediaRef} className="absolute inset-0 will-change-transform">
        <Image
          src={content.hero.desktopImage}
          alt={content.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className={`hidden object-cover md:block ${expectsVideo ? "opacity-0" : "opacity-100"}`}
        />
        <Image
          src={content.hero.mobileImage}
          alt={content.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className={`block object-cover md:hidden ${expectsVideo ? "opacity-0" : "opacity-100"}`}
        />
        <video
          ref={videoRef}
          key={videoSrc ?? "no-video"}
          data-hero-video
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => setVideoReady(true)}
          onEnded={() => {
            setVideoEnded(true);
            setIsIntroLocked(false);
          }}
          onError={() => {
            setVideoFailed(true);
            setIsIntroLocked(false);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
            videoReady && !videoFailed ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-b from-forest-deep/55 via-forest-deep/35 to-forest-deep/75 transition-opacity duration-700 ease-out ${
            lightOnVideo ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pt-20 text-center md:px-12 lg:px-16"
      >
        <div
          className={`flex flex-col items-center rounded-[2rem] px-6 py-10 transition-all duration-700 ease-out md:px-14 ${
            textHidden ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100"
          } ${
            textPanel
              ? "bg-ivory/70 shadow-[0_20px_60px_-30px_rgba(20,40,30,0.35)] backdrop-blur-md"
              : ""
          }`}
        >
          <h1
            className={`max-w-4xl text-balance font-serif text-5xl font-light leading-[1.02] tracking-editorial transition-colors duration-700 ease-out sm:text-6xl md:text-7xl lg:text-[6rem] ${lightOnVideo ? "text-forest-deep" : "text-ivory"}`}
          >
            {content.hero.title}
          </h1>
          <p
            className={`mt-6 max-w-xl font-sans text-sm font-light leading-relaxed transition-colors duration-700 ease-out md:text-base ${
              lightOnVideo ? "text-charcoal/80" : "text-ivory/85"
            }`}
          >
            {content.hero.subtitle}
          </p>

          <button
            type="button"
            onClick={() => scrollTo("#story")}
            className={`mt-12 inline-flex items-center gap-3 rounded-full border px-6 py-3 font-sans text-xs uppercase tracking-label transition-colors duration-150 ease-out hover:border-gold hover:bg-gold hover:text-forest-deep active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
              lightOnVideo
                ? "border-forest-deep/30 bg-ivory/60 text-forest-deep"
                : "border-ivory/30 bg-forest-deep/30 text-ivory"
            }`}
          >
            <span>{content.hero.scrollCue}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 3V13M8 13L3.5 8.5M8 13L12.5 8.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
