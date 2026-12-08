"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { useSiteContext } from "@/components/providers/SmoothScrollProvider";
import { useRevealOnScroll } from "@/lib/use-gsap-animations";
import { submitNewsletterInquiry } from "@/app/actions/newsletter";

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  consent?: string;
}

export function NewsletterSection() {
  const { content } = useSiteContext();
  const sectionRef = useRef<HTMLElement | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useRevealOnScroll(sectionRef);

  const validateClient = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!firstName.trim()) {
      nextErrors.firstName = content.newsletter.validation.firstNameRequired;
    }
    if (!lastName.trim()) {
      nextErrors.lastName = content.newsletter.validation.lastNameRequired;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = content.newsletter.validation.emailInvalid;
    }
    if (!consent) {
      nextErrors.consent = content.newsletter.validation.consentRequired;
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedMessage(null);
    setServerError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }
    setErrors({});

    const formData = new FormData();
    formData.set("firstName", firstName.trim());
    formData.set("lastName", lastName.trim());
    formData.set("email", email.trim());
    if (consent) formData.set("consent", "on");

    startTransition(async () => {
      const result = await submitNewsletterInquiry(formData);
      if (result.ok) {
        setSubmittedMessage(content.newsletter.successMessage);
        setFirstName("");
        setLastName("");
        setEmail("");
        setConsent(false);
      } else {
        setServerError(result.message);
        if (result.errors) setErrors(result.errors);
      }
    });
  };

  return (
    <section
      id="newsletter"
      ref={sectionRef}
      className="bg-stone/65 py-24 text-charcoal md:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="lg:col-span-5">
          <span
            data-reveal
            className="font-sans text-xs uppercase tracking-label text-forest"
          >
            {content.newsletter.sectionLabel}
          </span>
          <h2
            data-reveal
            className="mt-4 text-balance font-serif text-4xl font-light leading-[1.1] tracking-editorial text-charcoal md:text-5xl"
          >
            {content.newsletter.heading}
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-[50ch] font-sans text-base font-light leading-relaxed text-charcoal-muted"
          >
            {content.newsletter.intro}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          data-reveal
          className="flex flex-col gap-6 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="newsletter-first-name"
                className="block font-sans text-xs uppercase tracking-label text-charcoal-muted"
              >
                {content.newsletter.firstNameLabel}
              </label>
              <input
                id="newsletter-first-name"
                name="firstName"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder={content.newsletter.firstNamePlaceholder}
                aria-invalid={Boolean(errors.firstName)}
                className="mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 font-sans text-base text-charcoal placeholder:text-charcoal-muted/55 focus:border-forest focus:outline-none"
              />
              {errors.firstName && (
                <p className="mt-1.5 font-sans text-xs text-forest" role="alert">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="newsletter-last-name"
                className="block font-sans text-xs uppercase tracking-label text-charcoal-muted"
              >
                {content.newsletter.lastNameLabel}
              </label>
              <input
                id="newsletter-last-name"
                name="lastName"
                type="text"
                autoComplete="family-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder={content.newsletter.lastNamePlaceholder}
                aria-invalid={Boolean(errors.lastName)}
                className="mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 font-sans text-base text-charcoal placeholder:text-charcoal-muted/55 focus:border-forest focus:outline-none"
              />
              {errors.lastName && (
                <p className="mt-1.5 font-sans text-xs text-forest" role="alert">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="newsletter-email"
              className="block font-sans text-xs uppercase tracking-label text-charcoal-muted"
            >
              {content.newsletter.emailLabel}
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={content.newsletter.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              className="mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 font-sans text-base text-charcoal placeholder:text-charcoal-muted/55 focus:border-forest focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1.5 font-sans text-xs text-forest" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3.5">
              <input
                type="checkbox"
                name="consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-forest"
              />
              <span className="font-sans text-sm font-light leading-relaxed text-charcoal-muted">
                {content.newsletter.consentText}
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1.5 font-sans text-xs text-forest" role="alert">
                {errors.consent}
              </p>
            )}
          </div>

          {serverError && (
            <p className="font-sans text-sm text-forest" role="alert">
              {serverError}
            </p>
          )}

          {submittedMessage && (
            <p
              className="rounded-lg border border-forest/25 bg-forest/5 px-4 py-3 font-sans text-sm text-forest"
              role="status"
            >
              {submittedMessage}
            </p>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-3 rounded-full bg-forest px-8 py-4 font-sans text-xs uppercase tracking-label text-ivory transition-colors duration-150 ease-out hover:bg-forest-deep active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-forest"
            >
              <span>
                {isPending
                  ? content.newsletter.submittingLabel
                  : content.newsletter.submitLabel}
              </span>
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
        </form>
      </div>
    </section>
  );
}
