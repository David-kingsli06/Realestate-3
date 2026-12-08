"use server";

export interface NewsletterActionResult {
  ok: boolean;
  message: string;
  errors?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    consent?: string;
  };
}

export async function submitNewsletterInquiry(
  formData: FormData
): Promise<NewsletterActionResult> {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const consent = formData.get("consent") === "on";

  const errors: NewsletterActionResult["errors"] = {};

  if (!firstName) {
    errors.firstName = "First name is required.";
  }
  if (!lastName) {
    errors.lastName = "Last name is required.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "A valid email address is required.";
  }
  if (!consent) {
    errors.consent = "Consent is required.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Please review the highlighted fields.",
      errors,
    };
  }

  // Placeholder persistence hook — replace with CRM / database integration.
  return {
    ok: true,
    message: "Inquiry registered.",
  };
}
