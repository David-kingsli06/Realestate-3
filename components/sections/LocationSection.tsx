"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { useRevealOnScroll } from "@/lib/use-gsap-animations";
import { MOTION_CONFIG } from "@/lib/motion-config";

export function LocationSection() {
  const { content } = useSiteContext();
  const [selectedId, setSelectedId] = useState(content.location.places[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useRevealOnScroll(sectionRef);

  const selectedPlace =
    content.location.places.find((p) => p.id === selectedId) ??
    content.location.places[0];

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { opacity: 0, y: reduced ? 0 : 8 },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.15 : MOTION_CONFIG.duration.locationSwap,
          ease: MOTION_CONFIG.easing.reveal,
        }
      );
    }, panel);
    return () => ctx.revert();
  }, [selectedId]);

  return (
    <section
      id="location"
      ref={sectionRef}
      className="bg-ivory py-24 text-charcoal md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            data-reveal
            className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone lg:col-span-7"
          >
            <Image
              src={content.location.desktopImage}
              alt={content.location.imageAlt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="hidden object-cover md:block"
            />
            <Image
              src={content.location.mobileImage}
              alt={content.location.imageAlt}
              fill
              sizes="100vw"
              className="block object-cover md:hidden"
            />
          </div>

          <div className="lg:col-span-5">
            <span
              data-reveal
              className="font-sans text-xs uppercase tracking-label text-forest"
            >
              {content.location.sectionLabel}
            </span>
            <h2
              data-reveal
              className="mt-4 text-balance font-serif text-4xl font-light leading-[1.1] tracking-editorial text-charcoal md:text-5xl"
            >
              {content.location.heading}
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-[65ch] font-sans text-base font-light leading-relaxed text-charcoal-muted"
            >
              {content.location.intro}
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-charcoal/15 pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ul
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
              role="listbox"
              aria-label={content.location.sectionLabel}
            >
              {content.location.places.map((place) => {
                const isSelected = place.id === selectedPlace.id;
                return (
                  <li key={place.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(place.id)}
                      onMouseEnter={() => setSelectedId(place.id)}
                      className={`flex w-full items-center justify-between rounded-lg border px-4 py-3.5 text-left transition-colors duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-forest ${
                        isSelected
                          ? "border-forest bg-forest text-ivory"
                          : "border-charcoal/15 bg-stone/40 text-charcoal hover:border-forest/40 hover:bg-stone"
                      }`}
                    >
                      <div>
                        <span className="block font-serif text-xl font-normal">
                          {place.name}
                        </span>
                        <span
                          className={`mt-0.5 block font-sans text-[11px] uppercase tracking-label ${
                            isSelected ? "text-gold-soft" : "text-charcoal-muted"
                          }`}
                        >
                          {place.category}
                        </span>
                      </div>
                      <span
                        className={`font-sans text-xs tabular-nums ${
                          isSelected ? "text-gold" : "text-charcoal-muted"
                        }`}
                      >
                        {place.walkMinutes} {content.location.minutesUnit}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div
              ref={panelRef}
              className="flex h-full flex-col justify-between rounded-xl border border-charcoal/15 bg-stone/60 p-8"
            >
              <div>
                <span className="font-sans text-xs uppercase tracking-label text-forest">
                  {selectedPlace.category}
                </span>
                <h3 className="mt-3 font-serif text-3xl font-light tracking-editorial text-charcoal">
                  {selectedPlace.name}
                </h3>
                <p className="mt-4 font-sans text-sm font-light leading-relaxed text-charcoal-muted">
                  {selectedPlace.description}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-charcoal/15 pt-6">
                <div className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-forest"
                  >
                    <circle cx="13" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      d="M10 21L12 14L15 17V21M9 12L12 9L15 11L18 11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <span className="block font-sans text-[11px] uppercase tracking-label text-charcoal-muted">
                      {content.location.walkLabel}
                    </span>
                    <span className="font-serif text-2xl tabular-nums text-charcoal">
                      {selectedPlace.walkMinutes} {content.location.minutesUnit}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-forest"
                  >
                    <path
                      d="M5 13L7 7H17L19 13M4 13H20V17H4V13ZM7 17V19M17 17V19"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <span className="block font-sans text-[11px] uppercase tracking-label text-charcoal-muted">
                      {content.location.driveLabel}
                    </span>
                    <span className="font-serif text-2xl tabular-nums text-charcoal">
                      {selectedPlace.driveMinutes} {content.location.minutesUnit}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
