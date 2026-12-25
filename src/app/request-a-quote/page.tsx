import { EnquiryForm } from "@/components/enquiry-form";
import { Flag } from "@/components/flag";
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
    <>
      <section className="on-dark bg-blue text-white">
        <div className="wrap py-14 lg:py-16">
          <h1 className="h-page">Request a quotation</h1>
          <p className="lead mt-4 max-w-2xl">
            Describe the work and attach any drawings or photographs. The office you choose will reply to you
            directly.
          </p>
        </div>
      </section>
      <div className="wrap grid gap-14 py-14 lg:grid-cols-[1.7fr_1fr] lg:gap-20 lg:py-20">
        <EnquiryForm kind="quote" services={serviceOptions} />
        <aside className="grid content-start gap-10 lg:sticky lg:top-40 lg:self-start">
          <div>
            <h2 className="text-[1.25rem]">What helps us quote</h2>
            <ul className="ticks mt-4 grid gap-2.5 leading-snug">
              {helpful.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="border-t-4 border-blue bg-mist p-6">
            <h2 className="text-[1.25rem]">Prefer to talk it through?</h2>
            {officeList.map((office) => (
              <div key={office.id} className="mt-5">
                <p className="flex items-center gap-2.5">
                  <Flag code={office.countryCode} className="h-4 w-6" /> {office.city}
                </p>
                <a href={telHref(office)} className="inline-block py-0.5 text-[1.25rem] font-bold text-ink hover:text-red hover:underline">
                  {office.phone}
                </a>
                <br />
                <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="link inline-block py-1">
                  WhatsApp {office.city}
                </a>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
