/** Rules shared by the browser form and the API route, so both give the same answers. */
import type { OfficeId } from "@/content/site";

export const countries = ["South Africa", "Zambia", "Other"] as const;

export type EnquiryKind = "contact" | "quote";

export type Enquiry = {
  kind: EnquiryKind;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  office: OfficeId;
  message: string;
  consent: boolean;
};

export type FieldName = Exclude<keyof Enquiry, "kind"> | "files";
export type FieldErrors = Partial<Record<FieldName, string>>;

export const limits = { name: 100, company: 120, email: 160, phone: 30, message: 4000 } as const;

export const fileRules = {
  maxCount: 5,
  /** Vercel rejects request bodies over 4.5 MB, so the whole upload stays under 4 MB. */
  maxTotalBytes: 4 * 1024 * 1024,
  types: {
    "image/jpeg": ".jpg,.jpeg",
    "image/png": ".png",
    "image/webp": ".webp",
    "application/pdf": ".pdf",
  } as Record<string, string>,
  accept: ".jpg,.jpeg,.png,.webp,.pdf",
};

const emailPattern = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

export function officeForCountry(country: string): OfficeId {
  return country === "Zambia" ? "lusaka" : "johannesburg";
}

export function validateEnquiry(e: Enquiry, services: string[]): FieldErrors {
  const errors: FieldErrors = {};
  const digits = e.phone.replace(/\D/g, "");

  if (e.name.length < 2) errors.name = "Enter your full name.";
  else if (e.name.length > limits.name) errors.name = `Use ${limits.name} characters or fewer.`;

  if (e.company.length > limits.company) errors.company = `Use ${limits.company} characters or fewer.`;

  if (!e.email) errors.email = "Enter your email address.";
  else if (e.email.length > limits.email || !emailPattern.test(e.email))
    errors.email = "Enter a valid email address, for example name@company.co.za.";

  if (!digits) errors.phone = "Enter a phone number we can call you on.";
  else if (digits.length < 7 || digits.length > 15 || !/^[+\d\s().-]+$/.test(e.phone))
    errors.phone = "Enter a valid phone number, including the area or country code.";

  if (!(countries as readonly string[]).includes(e.country)) errors.country = "Choose your country.";
  if (!services.includes(e.service)) errors.service = "Choose a service, or pick “Other or not sure”.";
  if (e.office !== "johannesburg" && e.office !== "lusaka") errors.office = "Choose the office you prefer.";

  if (e.message.length < 10)
    errors.message =
      e.kind === "quote"
        ? "Describe what you need in at least 10 characters."
        : "Write a message of at least 10 characters.";
  else if (e.message.length > limits.message)
    errors.message = `Use ${limits.message} characters or fewer.`;

  if (!e.consent) errors.consent = "Tick the box so we may use your details to reply.";
  return errors;
}

export function validateFiles(files: { size: number; type: string }[]): string | undefined {
  if (files.length > fileRules.maxCount) return `Attach up to ${fileRules.maxCount} files.`;
  if (files.some((f) => !(f.type in fileRules.types))) return "Attach JPG, PNG, WebP or PDF files only.";
  if (files.some((f) => f.size === 0)) return "One of the files is empty. Remove it and try again.";
  if (files.reduce((n, f) => n + f.size, 0) > fileRules.maxTotalBytes)
    return "The files are larger than 4 MB in total. Remove one, or send them on WhatsApp.";
}

export function enquiryAsText(e: Enquiry): string {
  return [
    e.kind === "quote" ? "Quotation request" : "Website enquiry",
    "",
    `Name: ${e.name}`,
    e.company ? `Company: ${e.company}` : null,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    `Country: ${e.country}`,
    `Service: ${e.service}`,
    `Office: ${e.office === "lusaka" ? "Lusaka" : "Johannesburg"}`,
    "",
    e.message,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
