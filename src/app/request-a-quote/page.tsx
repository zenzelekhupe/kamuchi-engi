import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";
import { serviceOptions } from "@/content/services";
import { officeList, telHref, whatsappHref } from "@/content/site";
import hero from "@/images/general/reverse-engineering.jpg";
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
      <PageHero
        eyebrow="Quotations"
        title="Request a quotation"
        intro="Describe the work and attach any drawings or photographs. The office you choose will reply to you directly."
        image={hero}
        small
      />
      <section className="bg-ivory">
        <div className="wrap grid gap-x-20 gap-y-16 py-16 lg:grid-cols-12 lg:py-28">
          <div className="bg-white p-6 sm:p-12 lg:col-span-8">
            <EnquiryForm kind="quote" services={serviceOptions} />
          </div>
          <aside className="grid content-start gap-14 lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <div>
              <h2 className="t-3">What helps us quote</h2>
              <ul className="mt-5 border-t border-line">
                {helpful.map((h) => (
                  <li key={h} className="border-b border-line py-3">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="t-3">Prefer to talk it through?</h2>
              <div className="mt-5 grid gap-7">
                {officeList.map((office) => (
                  <div key={office.id}>
                    <p className="label text-body!">{office.city}</p>
                    <a
                      href={telHref(office)}
                      className="block font-serif text-[2rem] leading-tight whitespace-nowrap text-ink lining-nums transition-colors hover:text-accent"
                    >
                      {office.phone}
                    </a>
                    <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="link mt-3">
                      WhatsApp {office.city}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
