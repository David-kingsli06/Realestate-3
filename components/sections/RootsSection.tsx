"use client";

import { useRef } from "react";
import Image from "next/image";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { usePinnedRoots } from "@/lib/use-gsap-animations";

export function RootsSection() {
  const { content, scrollTo } = useSiteContext();
  const sectionRef = useRef<HTMLElement | null>(null);
  const secondImageRef = useRef<HTMLDivElement | null>(null);

  usePinnedRoots(sectionRef, secondImageRef);

  const [firstImg, secondImg] = content.roots.images;

  return (
    <section
      id="roots"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-forest-deep text-ivory"
    >
      <div className="absolute inset-0">
        <Image
          src={firstImg.src}
          alt={firstImg.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div
        ref={secondImageRef}
        className="absolute inset-0 motion-reduce:hidden"
      >
        <Image
          src={secondImg.src}
          alt={secondImg.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-forest-deep/55" />

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 text-center md:px-12 lg:px-16">
        <h2 className="font-serif text-5xl font-light tracking-editorial text-ivory sm:text-6xl md:text-7xl">
          {content.roots.heading}
        </h2>
        <p className="mt-5 max-w-xl font-sans text-base font-light leading-relaxed text-ivory/85 md:text-lg">
          {content.roots.line}
        </p>
        <button
          type="button"
          onClick={() => scrollTo(content.roots.ctaHref)}
          className="mt-9 inline-flex items-center gap-3 rounded-full border border-gold bg-gold px-7 py-3.5 font-sans text-xs uppercase tracking-label text-forest-deep transition-colors duration-150 ease-out hover:border-ivory hover:bg-ivory active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
        >
          <span>{content.roots.ctaLabel}</span>
        </button>
      </div>
    </section>
  );
}
