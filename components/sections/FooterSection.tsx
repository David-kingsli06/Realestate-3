"use client";

import { useRef } from "react";
import Image from "next/image";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { useFooterTrees } from "@/lib/use-gsap-animations";

export function FooterSection() {
  const { content, scrollTo } = useSiteContext();
  const footerRef = useRef<HTMLElement | null>(null);
  const leftTreeRef = useRef<HTMLDivElement | null>(null);
  const rightTreeRef = useRef<HTMLDivElement | null>(null);

  useFooterTrees(footerRef, leftTreeRef, rightTreeRef);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-forest-deep pt-20 text-ivory md:pt-28"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/15 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl font-light tracking-editorial text-ivory md:text-4xl">
              {content.brand.name}
            </p>
            <p className="mt-3 max-w-sm font-sans text-sm font-light leading-relaxed text-ivory/70">
              {content.brand.tagline}
            </p>
            <p className="mt-6 font-sans text-xs uppercase tracking-label text-gold-soft">
              {content.brand.address}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs uppercase tracking-label text-gold-soft">
              {content.footer.navHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {content.footer.navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="font-sans text-sm font-light text-ivory/80 transition-colors duration-150 hover:text-gold"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs uppercase tracking-label text-gold-soft">
              {content.footer.socialHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {content.footer.socialLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("#") ? (
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      className="font-sans text-sm font-light text-ivory/80 transition-colors duration-150 hover:text-gold"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-sm font-light text-ivory/80 transition-colors duration-150 hover:text-gold"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs uppercase tracking-label text-gold-soft">
              {content.footer.contactHeading}
            </h2>
            <div className="mt-4 space-y-2.5 font-sans text-sm font-light text-ivory/85">
              <a
                href={`tel:${content.brand.phone.replace(/\s+/g, "")}`}
                className="block transition-colors duration-150 hover:text-gold"
              >
                {content.brand.phone}
              </a>
              <p className="text-ivory/65">{content.brand.email}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 py-8 text-xs text-ivory/55 md:flex-row md:items-center">
          <p className="max-w-2xl leading-relaxed">
            {content.footer.legalDisclaimer}
          </p>
          <p className="shrink-0">{content.footer.copyright}</p>
        </div>
      </div>

      <div className="relative mt-6 h-[22rem] w-full overflow-hidden md:h-[28rem]">
        <Image
          src={content.footer.courtyardImage}
          alt={content.footer.courtyardAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep via-transparent to-forest-deep/65" />

        <div
          ref={leftTreeRef}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-8 h-72 w-48 will-change-transform md:left-4 md:h-96 md:w-64"
        >
          <Image
            src={content.footer.treeLeftImage}
            alt=""
            fill
            sizes="256px"
            className="object-contain object-bottom"
          />
        </div>

        <div
          ref={rightTreeRef}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-8 h-72 w-48 will-change-transform md:right-4 md:h-96 md:w-64"
        >
          <Image
            src={content.footer.treeRightImage}
            alt=""
            fill
            sizes="256px"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </footer>
  );
}
