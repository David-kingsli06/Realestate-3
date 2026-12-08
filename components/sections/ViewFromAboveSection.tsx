"use client";

import { useRef } from "react";
import Image from "next/image";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { useHorizontalGallery } from "@/lib/use-gsap-animations";

export function ViewFromAboveSection() {
  const { content } = useSiteContext();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useHorizontalGallery(sectionRef, trackRef);

  return (
    <section
      id="view-from-above"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-forest-deep py-20 text-ivory"
    >
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <Image
          src={content.viewFromAbove.backgroundImage}
          alt={content.viewFromAbove.backgroundAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto mb-10 w-full max-w-[1440px] px-6 md:px-12 lg:px-16">
        <span className="font-sans text-xs uppercase tracking-label text-gold-soft">
          {content.viewFromAbove.sectionLabel}
        </span>
        <h2 className="mt-3 font-serif text-4xl font-light tracking-editorial text-ivory md:text-5xl">
          {content.viewFromAbove.heading}
        </h2>
      </div>

      <div className="w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-6 px-6 md:gap-10 md:px-12 lg:px-16 motion-reduce:w-full motion-reduce:flex-col"
        >
          {content.viewFromAbove.slides.map((slide, index) => (
            <figure
              key={slide.id}
              className="w-[84vw] shrink-0 md:w-[68vw] lg:w-[62vw] motion-reduce:w-full"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-forest">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 62vw, 84vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-b border-ivory/15 pb-4">
                <div>
                  <span className="font-serif text-2xl font-light text-ivory">
                    {slide.title}
                  </span>
                  <p className="mt-1 font-sans text-sm font-light text-ivory/75">
                    {slide.caption}
                  </p>
                </div>
                <span className="font-sans text-xs uppercase tracking-label tabular-nums text-gold">
                  0{index + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
