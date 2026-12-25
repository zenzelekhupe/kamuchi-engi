import { EnquiryForm } from "@/components/enquiry-form";
import { serviceOptions } from "@/content/services";
import { officeList, telHref, whatsappHref } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/request-a-quote",
  "Request a Quotation",
  "Ask Kamuchi Engineering for a quotation. Choose a service, describe your requirements, pick an office and attach documents or equipment photos.",
);

const helpful = [
  "The type of equipment and roughly how old it is",
  "Where the site is",
  "What has gone wrong, or what you want installed",
  "Photographs of the equipment or its nameplate",
];

export default function QuotePage() {
  return (
    <section className="sheet pt-12 pb-24 lg:grid-rows-[auto_1fr] lg:pt-20 lg:pb-36">
      <div className="lg:[grid-column:c_1/c_6]">
        <h1 className="t-1">Request a quotation</h1>
        <p className="prose-lead mt-6 max-w-md text-ink">
          Describe the work and attach any drawings or photographs. The office you choose will reply to you
          directly.
        </p>
      </div>
      <div className="mt-12 lg:row-span-2 lg:row-start-1 lg:mt-2 lg:[grid-column:c_7/main-end]">
        <EnquiryForm kind="quote" services={serviceOptions} />
      </div>
      <aside className="mt-16 grid content-start gap-10 lg:sticky lg:top-32 lg:row-start-2 lg:mt-14 lg:self-start lg:[grid-column:c_1/c_5]">
        <div>
          <h2 className="t-3">What helps us quote</h2>
          <ul className="prose mt-3 leading-snug">
            {helpful.map((h) => (
              <li key={h} className="border-t border-line py-2.5">
                {h}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="t-3">Prefer to talk it through?</h2>
          <div className="mt-3 grid gap-5">
            {officeList.map((office) => (
              <p key={office.id}>
                {office.city}
                <a
                  href={telHref(office)}
                  className="block text-[1.65rem] leading-tight font-semibold tracking-[-0.015em] text-ink transition-colors [font-stretch:88%] hover:text-red"
                >
                  {office.phone}
                </a>
                <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="link mt-1.5 inline-block">
                  WhatsApp {office.city}
                </a>
              </p>
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
}
