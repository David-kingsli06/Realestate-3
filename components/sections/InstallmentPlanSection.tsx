"use client";

import { useRef } from "react";
import Image from "next/image";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { useProgressLine, useRevealOnScroll } from "@/lib/use-gsap-animations";

export function InstallmentPlanSection() {
  const { content } = useSiteContext();
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useRevealOnScroll(sectionRef);
  useProgressLine(timelineRef, lineRef);

  return (
    <section
      id="installment-plan"
      ref={sectionRef}
      className="bg-ivory py-24 text-charcoal md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span
              data-reveal
              className="font-sans text-xs uppercase tracking-label text-forest"
            >
              {content.installmentPlan.sectionLabel}
            </span>
            <h2
              data-reveal
              className="mt-4 font-serif text-4xl font-light tracking-editorial text-charcoal md:text-5xl"
            >
              {content.installmentPlan.heading}
            </h2>
            <p
              data-reveal
              className="mt-4 max-w-[60ch] font-sans text-base font-light leading-relaxed text-charcoal-muted"
            >
              {content.installmentPlan.intro}
            </p>
          </div>

          <a
            data-reveal
            href={content.installmentPlan.permitHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 self-start rounded-full border border-forest/30 bg-stone/60 px-6 py-3 font-sans text-xs uppercase tracking-label text-forest transition-colors duration-150 ease-out hover:border-forest hover:bg-forest hover:text-ivory active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-forest md:self-auto"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 3H7C5.895 3 5 3.895 5 5V19C5 20.105 5.895 21 7 21H17C18.105 21 19 20.105 19 19V8L14 3Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M14 3V8H19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span>{content.installmentPlan.permitLabel}</span>
          </a>
        </div>

        <div
          data-reveal
          className="relative mt-12 aspect-[21/9] w-full overflow-hidden rounded-xl bg-stone"
        >
          <Image
            src={content.installmentPlan.desktopImage}
            alt={content.installmentPlan.imageAlt}
            fill
            sizes="100vw"
            className="hidden object-cover md:block"
          />
          <Image
            src={content.installmentPlan.mobileImage}
            alt={content.installmentPlan.imageAlt}
            fill
            sizes="100vw"
            className="block object-cover md:hidden"
          />
        </div>

        <div ref={timelineRef} className="relative mt-16">
          <div className="hidden h-px w-full bg-charcoal/15 lg:block">
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-gold will-change-transform"
            />
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-0 lg:grid-cols-5 lg:gap-6">
            {content.installmentPlan.steps.map((step, index) => (
              <li
                key={`${step.percentage}-${index}`}
                data-reveal
                className="relative flex flex-col border-l border-charcoal/15 pl-6 lg:border-l-0 lg:pl-0 lg:pt-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border border-forest bg-ivory lg:left-0 lg:-top-[5px]"
                />
                <span className="font-serif text-4xl font-light tabular-nums tracking-editorial text-forest md:text-5xl">
                  {step.percentage}
                </span>
                <h3 className="mt-3 font-serif text-xl font-medium text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-sm font-light leading-relaxed text-charcoal-muted">
                  {step.milestone}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
