import { serviceOptions } from "@/content/services";
import type { OfficeId } from "@/content/site";
import {
  enquiryAsText,
  fileRules,
  officeForCountry,
  validateEnquiry,
  validateFiles,
  type Enquiry,
} from "@/lib/enquiry";
import { matchesDeclaredType } from "@/lib/file-signature";
import { mailIsConfigured, sendEnquiryMail, type Attachment } from "@/lib/mailer";
import { isRateLimited } from "@/lib/rate-limit";

export const maxDuration = 30;

const MIN_FILL_MS = 3000;
const MAX_BODY_BYTES = fileRules.maxTotalBytes + 100_000;

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return !!origin && new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply(403, { error: "forbidden" });
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES)
    return reply(413, { error: "too_large" });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { error: "bad_request" });
  }

  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };

  // Hidden field and timing check. Bots get a normal-looking answer and nothing is sent.
  const elapsed = Number(text("elapsed"));
  if (text("website") || !(elapsed >= MIN_FILL_MS)) return reply(200, { ok: true });

  const country = text("country");
  const enquiry: Enquiry = {
    kind: text("kind") === "quote" ? "quote" : "contact",
    name: text("name").replace(/\s+/g, " "),
    company: text("company").replace(/\s+/g, " "),
    email: text("email"),
    phone: text("phone"),
    country,
    service: text("service"),
    office: (text("office") || officeForCountry(country)) as OfficeId,
    message: text("message"),
    consent: text("consent") === "yes",
  };

  const files = form.getAll("files").filter((f): f is File => f instanceof File);
  const errors = validateEnquiry(enquiry, serviceOptions);
  const fileError = validateFiles(files);
  if (fileError) errors.files = fileError;

  const attachments: Attachment[] = [];
  if (!fileError) {
    for (const [i, file] of files.entries()) {
      const content = Buffer.from(await file.arrayBuffer());
      if (!matchesDeclaredType(content, file.type)) {
        errors.files = "One of the files is damaged or is not the type its name suggests.";
        break;
      }
      const filename = file.name.replace(/[^\w.\- ]+/g, "_").slice(-100) || `attachment-${i + 1}`;
      attachments.push({ filename, content, contentType: file.type });
    }
  }
  if (Object.keys(errors).length) return reply(422, { error: "invalid", fields: errors });

  if (!mailIsConfigured()) return reply(503, { error: "not_configured" });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return reply(429, { error: "rate_limited" });

  const label = enquiry.kind === "quote" ? "Quotation request" : "Website enquiry";
  try {
    await sendEnquiryMail({
      subject: `${label}: ${enquiry.service} (${enquiry.name}, ${enquiry.country})`,
      text: enquiryAsText(enquiry),
      replyTo: { name: enquiry.name, address: enquiry.email },
      attachments,
    });
  } catch (error) {
    // Log the failure only. Personal details stay out of the logs.
    console.error("Enquiry email failed:", error instanceof Error ? error.message : "unknown error");
    return reply(502, { error: "delivery_failed" });
  }
  return reply(200, { ok: true });
}
