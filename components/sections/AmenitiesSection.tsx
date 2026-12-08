"use client";

import { useRef } from "react";
import Image from "next/image";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { useRevealOnScroll } from "@/lib/use-gsap-animations";

export function AmenitiesSection() {
  const { content } = useSiteContext();
  const sectionRef = useRef<HTMLElement | null>(null);

  useRevealOnScroll(sectionRef);

  return (
    <section
      id="amenities"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-forest-deep py-24 text-ivory md:py-32"
    >
      <div className="absolute inset-0">
        <Image
          src={content.amenities.desktopImage}
          alt={content.amenities.imageAlt}
          fill
          sizes="100vw"
          className="hidden object-cover md:block"
        />
        <Image
          src={content.amenities.mobileImage}
          alt={content.amenities.imageAlt}
          fill
          sizes="100vw"
          className="block object-cover md:hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/50 to-forest-deep/25" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span
              data-reveal
              className="font-sans text-xs uppercase tracking-label text-gold-soft"
            >
              {content.amenities.sectionLabel}
            </span>
            <h2
              data-reveal
              className="mt-4 text-balance font-serif text-4xl font-light leading-[1.08] tracking-editorial text-ivory sm:text-5xl md:text-6xl"
            >
              {content.amenities.heading}
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-[65ch] font-sans text-base font-light leading-relaxed text-ivory/85"
            >
              {content.amenities.body}
            </p>
          </div>

          <ul
            data-reveal
            className="flex flex-col gap-3 border-t border-ivory/20 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          >
            {content.amenities.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 font-sans text-sm font-normal text-ivory/90"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
