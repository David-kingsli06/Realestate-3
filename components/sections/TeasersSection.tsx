"use client";

import { useRef } from "react";
import Image from "next/image";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { useRevealOnScroll } from "@/lib/use-gsap-animations";
import type { TeaserBlock } from "@/lib/content";

function TeaserCard({ block }: { block: TeaserBlock }) {
  const { scrollTo } = useSiteContext();

  return (
    <article id={block.id} className="group flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone">
        <Image
          src={block.desktopImage}
          alt={block.imageAlt}
          fill
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="hidden object-cover transition-transform duration-500 ease-out md:block md:group-hover:scale-[1.03]"
        />
        <Image
          src={block.mobileImage}
          alt={block.imageAlt}
          fill
          sizes="100vw"
          className="block object-cover md:hidden"
        />
      </div>

      <div className="mt-8 flex flex-col items-start">
        <span
          data-reveal
          className="font-sans text-xs uppercase tracking-label text-forest"
        >
          {block.label}
        </span>
        <h2
          data-reveal
          className="mt-3 font-serif text-3xl font-light tracking-editorial text-charcoal md:text-4xl"
        >
          {block.heading}
        </h2>
        <p
          data-reveal
          className="mt-4 max-w-[55ch] font-sans text-base font-light leading-relaxed text-charcoal-muted"
        >
          {block.body}
        </p>
        <button
          type="button"
          data-reveal
          onClick={() => scrollTo(block.ctaHref)}
          className="mt-6 inline-flex items-center gap-2.5 border-b border-forest/40 pb-1 font-sans text-xs uppercase tracking-label text-forest transition-colors duration-150 ease-out hover:border-gold hover:text-gold active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-forest"
        >
          <span>{block.ctaLabel}</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}

export function TeasersSection() {
  const { content } = useSiteContext();
  const sectionRef = useRef<HTMLElement | null>(null);

  useRevealOnScroll(sectionRef);

  return (
    <section ref={sectionRef} className="bg-stone/55 py-24 text-charcoal md:py-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-2 lg:gap-12 lg:px-16">
        <TeaserCard block={content.teasers.residences} />
        <TeaserCard block={content.teasers.business} />
      </div>
    </section>
  );
}
