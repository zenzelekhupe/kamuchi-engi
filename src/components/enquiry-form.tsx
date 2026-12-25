"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { email as companyEmail, officeList, offices, whatsappHref, type OfficeId } from "@/content/site";
import {
  countries,
  enquiryAsText,
  fileRules,
  limits,
  officeForCountry,
  validateEnquiry,
  validateFiles,
  type Enquiry,
  type EnquiryKind,
  type FieldErrors,
  type FieldName,
} from "@/lib/enquiry";
import { shrinkImage } from "@/lib/shrink-image";
import { CloseIcon, FileIcon, MailIcon, WhatsAppIcon } from "./icons";

type Status = "idle" | "sending" | "sent" | "failed";

const failureText: Record<string, string> = {
  not_configured: "Online sending is not available at the moment.",
  rate_limited: "You have sent several enquiries in a short time. Wait ten minutes and try again.",
  too_large: "The files are larger than 4 MB in total. Remove one and try again.",
};

function Field({
  id,
  label,
  error,
  hint,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-body"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 mb-2 text-[0.95rem]">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.95rem] font-medium text-red">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({ kind, services }: { kind: EnquiryKind; services: string[] }) {
  const quote = kind === "quote";
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [draft, setDraft] = useState<Enquiry | null>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus();
  }, [status]);

  const read = (): Enquiry => {
    const data = new FormData(form.current!);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const country = get("country");
    return {
      kind,
      name: get("name"),
      company: get("company"),
      email: get("email"),
      phone: get("phone"),
      country,
      service: get("service"),
      office: (quote ? get("office") : officeForCountry(country)) as OfficeId,
      message: get("message"),
      consent: get("consent") === "yes",
    };
  };

  const showErrors = (next: FieldErrors) => {
    setErrors(next);
    // Go to the first problem in the order the visitor sees the fields.
    const ids = new Set(Object.keys(next).map((field) => `${kind}-${field}`));
    const first = [...form.current!.elements].find((el) => ids.has(el.id));
    if (first instanceof HTMLElement) first.focus();
  };

  const clearError = (field: FieldName) =>
    setErrors((old) => (old[field] ? { ...old, [field]: undefined } : old));

  const addFiles = async (list: FileList | null) => {
    if (!list?.length) return;
    const added = await Promise.all([...list].map(shrinkImage));
    const next = [...files, ...added];
    const error = validateFiles(next);
    if (error) setErrors((old) => ({ ...old, files: error }));
    else {
      setFiles(next);
      clearError("files");
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    const enquiry = read();
    const found = validateEnquiry(enquiry, services);
    const fileError = validateFiles(files);
    if (fileError) found.files = fileError;
    if (Object.keys(found).length) return showErrors(found);

    setErrors({});
    setDraft(enquiry);
    setStatus("sending");

    const body = new FormData();
    for (const [key, value] of Object.entries(enquiry)) body.set(key, String(value));
    body.set("consent", "yes");
    body.set("website", String(new FormData(form.current!).get("website") ?? ""));
    body.set("elapsed", String(Date.now() - startedAt.current));
    for (const file of files) body.append("files", file);

    let code = "network";
    try {
      const response = await fetch("/api/enquiries", { method: "POST", body });
      if (response.ok) return setStatus("sent");
      const data = await response.json().catch(() => ({}));
      if (response.status === 422 && data.fields) {
        setStatus("idle");
        return showErrors(data.fields);
      }
      code = response.status === 413 ? "too_large" : (data.error ?? code);
    } catch {
      // Falls through to the message below.
    }
    setFailure(failureText[code] ?? "Your enquiry could not be sent. Check your connection and try again.");
    setStatus("failed");
  };

  const attrs = (name: FieldName, hint = false) => ({
    id: `${kind}-${name}`,
    name,
    onChange: () => clearError(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [hint && `${kind}-${name}-hint`, errors[name] && `${kind}-${name}-error`].filter(Boolean).join(" ") ||
      undefined,
  });

  if (status === "sent" && draft) {
    return (
      <div ref={result} tabIndex={-1} role="status" className="border-l-4 border-whatsapp bg-mist p-7 outline-none sm:p-9">
        <h3 className="text-2xl">{quote ? "Quotation request sent" : "Enquiry sent"}</h3>
        <p className="mt-3">
          Thank you, {draft.name}. Our {offices[draft.office].city} office will reply to{" "}
          <span className="font-semibold text-ink">{draft.email}</span> or call you on{" "}
          <span className="font-semibold text-ink">{draft.phone}</span>.
        </p>
        <button
          type="button"
          className="btn btn-outline mt-6"
          onClick={() => {
            setFiles([]);
            setStatus("idle");
            startedAt.current = Date.now();
          }}
        >
          Send another {quote ? "request" : "enquiry"}
        </button>
      </div>
    );
  }

  const contactFields = (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${kind}-name`} label="Full name" error={errors.name}>
          <input {...attrs("name")} className="field" autoComplete="name" maxLength={limits.name} aria-required />
        </Field>
        <Field id={`${kind}-company`} label="Company name" optional error={errors.company}>
          <input {...attrs("company")} className="field" autoComplete="organization" maxLength={limits.company} />
        </Field>
        <Field id={`${kind}-email`} label="Email address" error={errors.email}>
          <input {...attrs("email")} type="email" className="field" autoComplete="email" maxLength={limits.email} aria-required />
        </Field>
        <Field id={`${kind}-phone`} label="Phone number" error={errors.phone}>
          <input {...attrs("phone")} type="tel" className="field" autoComplete="tel" maxLength={limits.phone} aria-required />
        </Field>
      </div>
      <Field id={`${kind}-country`} label="Country" error={errors.country}>
        <select {...attrs("country")} className="field" defaultValue="" aria-required>
          <option value="" disabled>
            Choose a country
          </option>
          {countries.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
    </>
  );

  const serviceField = (
    <Field id={`${kind}-service`} label="Service required" error={errors.service}>
      <select {...attrs("service")} className="field" defaultValue="" aria-required>
        <option value="" disabled>
          Choose a service
        </option>
        {services.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </Field>
  );

  const messageField = (
    <Field
      id={`${kind}-message`}
      label={quote ? "Your engineering requirements" : "Message"}
      hint={quote ? "Include the equipment, the site and when you need the work done." : undefined}
      error={errors.message}
    >
      <textarea
        {...attrs("message", quote)}
        className="field min-h-36 resize-y"
        rows={6}
        maxLength={limits.message}
        aria-required
      />
    </Field>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-6">
      {quote ? (
        <>
          <h2 className="text-[1.4rem]">What you need</h2>
          {serviceField}
          {messageField}
          <Field
            id={`${kind}-files`}
            label="Documents or equipment photographs"
            optional
            hint="Up to 5 JPG, PNG, WebP or PDF files, 4 MB in total. Large photos are made smaller for you."
            error={errors.files}
          >
            <input
              {...attrs("files", true)}
              type="file"
              multiple
              accept={fileRules.accept}
              onChange={(e) => {
                void addFiles(e.target.files);
                e.target.value = "";
              }}
              className="field cursor-pointer border-dashed py-4 file:mr-4 file:cursor-pointer file:border-0 file:bg-blue file:px-4 file:py-2 file:font-semibold file:text-white"
            />
            {files.length > 0 && (
              <ul aria-label="Attached files" className="mt-3 grid gap-2">
                {files.map((file, i) => (
                  <li key={`${file.name}-${i}`} className="flex items-center gap-3 bg-mist pl-4">
                    <FileIcon className="shrink-0 text-blue" />
                    <span className="min-w-0 flex-1 truncate text-ink">{file.name}</span>
                    <span className="shrink-0 text-[0.95rem]">{Math.max(1, Math.round(file.size / 1024))} KB</span>
                    <button
                      type="button"
                      aria-label={`Remove ${file.name}`}
                      onClick={() => {
                        setFiles(files.filter((_, n) => n !== i));
                        clearError("files");
                      }}
                      className="grid size-11 shrink-0 place-items-center text-ink hover:text-red"
                    >
                      <CloseIcon width={16} height={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Field>
          <fieldset aria-describedby={errors.office ? `${kind}-office-error` : undefined}>
            <legend className="mb-2 font-semibold text-ink">Preferred office</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {officeList.map((office, i) => (
                <label
                  key={office.id}
                  className="flex cursor-pointer items-center gap-3 border border-[#8b94a1] px-4 py-3.5 leading-snug hover:border-ink has-checked:border-blue has-checked:bg-blue-tint has-checked:shadow-[inset_0_0_0_1px_var(--color-blue)]"
                >
                  <input
                    type="radio"
                    name="office"
                    value={office.id}
                    id={i === 0 ? `${kind}-office` : undefined}
                    onChange={() => clearError("office")}
                    className="size-5 accent-blue"
                  />
                  <span>
                    <span className="block font-semibold text-ink">{office.city}</span>
                    {office.country}
                  </span>
                </label>
              ))}
            </div>
            {errors.office && (
              <p id={`${kind}-office-error`} className="mt-1.5 text-[0.95rem] font-medium text-red">
                {errors.office}
              </p>
            )}
          </fieldset>
          <h2 className="mt-4 border-t border-line pt-8 text-[1.4rem]">Your contact details</h2>
          {contactFields}
        </>
      ) : (
        <>
          {contactFields}
          {serviceField}
          {messageField}
        </>
      )}

      <div>
        <label className="flex cursor-pointer gap-3 leading-snug">
          <input
            {...attrs("consent")}
            type="checkbox"
            value="yes"
            aria-required
            className="mt-0.5 size-5 shrink-0 accent-blue"
          />
          <span>
            Kamuchi Engineering may use these details to respond to my {quote ? "request" : "enquiry"}, as set out
            in the{" "}
            <Link href="/privacy" className="link">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${kind}-consent-error`} className="mt-1.5 text-[0.95rem] font-medium text-red">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "failed" && draft && (
        <div ref={result} tabIndex={-1} role="alert" className="border-l-4 border-red bg-mist p-6 outline-none">
          <p className="font-semibold text-ink">{failure}</p>
          <p className="mt-1">
            Your details are still in the form. You can also send them straight to our{" "}
            {offices[draft.office].city} office
            {files.length > 0 && ", then add your files in the chat or email"}:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              href={whatsappHref(offices[draft.office], enquiryAsText(draft))}
            >
              <WhatsAppIcon /> Send on WhatsApp
            </a>
            <a
              className="btn btn-outline"
              href={`mailto:${companyEmail}?subject=${encodeURIComponent(
                `${quote ? "Quotation request" : "Website enquiry"}: ${draft.service}`,
              )}&body=${encodeURIComponent(enquiryAsText(draft))}`}
            >
              <MailIcon /> Send by email
            </a>
          </div>
        </div>
      )}

      <button type="submit" aria-disabled={status === "sending"} className="btn btn-red justify-self-start px-8 aria-disabled:opacity-70">
        {status === "sending" ? "Sending…" : quote ? "Send quotation request" : "Submit enquiry"}
      </button>
    </form>
  );
}
