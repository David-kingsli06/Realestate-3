"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { usePinnedStory } from "@/lib/use-gsap-animations";

export function StorySection() {
  const { content, scrollTo } = useSiteContext();
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleStepChange = useCallback((idx: number) => {
    setActiveStep(idx);
  }, []);

  usePinnedStory(sectionRef, blockRefs, handleStepChange);

  const steps = content.story.steps;

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-forest text-ivory"
    >
      <div className="absolute inset-0">
        <Image
          src={content.story.backgroundImage}
          alt={content.story.imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-deep/70" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-24 md:px-12 lg:px-16">
        <div className="mb-10 flex items-center justify-between border-b border-ivory/15 pb-5">
          <span className="font-sans text-xs uppercase tracking-label text-gold-soft">
            {content.brand.name}
          </span>
          <div className="font-sans text-xs uppercase tracking-label tabular-nums text-ivory/80">
            <span className="text-gold">{steps[activeStep]?.step ?? "01"}</span>
            <span className="mx-2 text-ivory/40">/</span>
            <span>0{steps.length}</span>
          </div>
        </div>

        <div className="relative min-h-[22rem] md:min-h-[20rem]">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              ref={(el) => {
                blockRefs.current[idx] = el;
              }}
              className="motion-reduce:static motion-reduce:mb-12 motion-reduce:opacity-100 md:absolute md:inset-0 flex flex-col justify-center"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                <div className="flex items-center gap-4 lg:col-span-3">
                  <span className="font-serif text-3xl font-light tabular-nums text-gold">
                    {item.step}
                  </span>
                  <span className="font-sans text-xs uppercase tracking-label text-ivory/75">
                    {item.eyebrow}
                  </span>
                </div>

                <div className="lg:col-span-9">
                  <h2 className="max-w-3xl text-balance font-serif text-3xl font-light leading-[1.12] tracking-editorial text-ivory sm:text-4xl md:text-5xl">
                    {item.heading}
                  </h2>
                  <p className="mt-6 max-w-[65ch] font-sans text-base font-light leading-relaxed text-ivory/80">
                    {item.body}
                  </p>
                  {item.ctaLabel && item.ctaHref && (
                    <button
                      type="button"
                      onClick={() => scrollTo(item.ctaHref!)}
                      className="mt-8 inline-flex items-center gap-3 rounded-full border border-gold bg-gold px-6 py-3 font-sans text-xs uppercase tracking-label text-forest-deep transition-colors duration-150 ease-out hover:bg-ivory hover:border-ivory active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                    >
                      <span>{item.ctaLabel}</span>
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
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
