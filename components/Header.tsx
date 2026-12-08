"use client";

import { useEffect, useRef } from "react";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { useMenuOverlayAnimation } from "@/lib/use-gsap-animations";

export function Header() {
  const {
    content,
    locale,
    setLocale,
    scrollTo,
    isMenuOpen,
    setIsMenuOpen,
  } = useSiteContext();

  const overlayRef = useRef<HTMLDivElement | null>(null);

  useMenuOverlayAnimation(isMenuOpen, overlayRef);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen, setIsMenuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-ivory/10 bg-forest-deep/75 text-ivory backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-20 md:px-12 lg:px-16">
          <button
            type="button"
            onClick={() => scrollTo("#hero")}
            className="group flex items-center gap-3 text-left transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-gold transition-transform duration-200 ease-out group-hover:scale-105"
            >
              <path
                d="M12 2.5C7.5 6.8 5.5 11.1 5.5 15.2C5.5 18.8 8.4 21.5 12 21.5C15.6 21.5 18.5 18.8 18.5 15.2C18.5 11.1 16.5 6.8 12 2.5Z"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path
                d="M12 7.5V21.5M12 13L15.5 10.5M12 16L8.5 13.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
            <span className="whitespace-nowrap font-serif text-base font-medium tracking-editorial text-ivory sm:text-xl md:text-2xl">
              {content.brand.name}
            </span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <button
              type="button"
              onClick={() => scrollTo("#newsletter")}
              className="rounded-full border border-gold/60 bg-gold/10 px-4 py-2 font-sans text-xs uppercase tracking-label text-ivory transition-colors duration-150 ease-out hover:border-gold hover:bg-gold hover:text-forest-deep active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold max-sm:px-3 max-sm:text-[11px] md:px-5"
            >
              {content.header.inquireLabel}
            </button>

            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="site-menu-overlay"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2.5 rounded-full border border-ivory/25 px-4 py-2 font-sans text-xs uppercase tracking-label text-ivory transition-colors duration-150 ease-out hover:border-ivory hover:bg-ivory hover:text-forest-deep active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold md:px-5"
            >
              <span>{isMenuOpen ? content.header.closeLabel : content.header.menuLabel}</span>
              <span className="flex h-3 w-3.5 flex-col justify-between" aria-hidden="true">
                <span
                  className={`block h-px w-full bg-current transition-transform duration-200 ${
                    isMenuOpen ? "translate-y-[5.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-transform duration-200 ${
                    isMenuOpen ? "-translate-y-[5.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu-overlay"
        ref={overlayRef}
        aria-hidden={!isMenuOpen}
        className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between bg-forest-deep px-6 pb-10 pt-24 text-ivory opacity-0 md:px-12 md:pb-12 md:pt-28 lg:px-16"
      >
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <nav aria-label="Primary navigation" className="lg:col-span-8">
            <ul className="grid grid-cols-1 gap-y-2 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-3">
              {content.header.menuItems.map((item) => (
                <li key={item.label} data-menu-link>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.href)}
                    className="group flex items-baseline gap-3 py-1 text-left font-serif text-3xl font-light tracking-editorial text-ivory/90 transition-colors duration-150 ease-out hover:text-gold active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold md:text-4xl lg:text-[2.75rem]"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-200 ease-out group-hover:w-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div
            data-menu-link
            className="flex flex-col justify-between gap-8 border-t border-ivory/15 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
          >
            <div>
              <p className="font-sans text-xs uppercase tracking-label text-gold-soft">
                {content.brand.address}
              </p>
              <p className="mt-3 font-serif text-2xl font-light text-ivory">
                {content.brand.tagline}
              </p>
            </div>

            <div className="space-y-2 font-sans text-sm text-ivory/75">
              <p>{content.brand.phone}</p>
              <p>{content.brand.email}</p>
            </div>

            <div className="flex items-center gap-2" role="group" aria-label="Language switch">
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-4 py-1.5 font-sans text-xs uppercase tracking-label transition-colors duration-150 active:scale-[0.97] ${
                  locale === "en"
                    ? "bg-gold text-forest-deep"
                    : "border border-ivory/25 text-ivory/75 hover:border-ivory hover:text-ivory"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("sr")}
                className={`rounded-full px-4 py-1.5 font-sans text-xs uppercase tracking-label transition-colors duration-150 active:scale-[0.97] ${
                  locale === "sr"
                    ? "bg-gold text-forest-deep"
                    : "border border-ivory/25 text-ivory/75 hover:border-ivory hover:text-ivory"
                }`}
              >
                SR
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
