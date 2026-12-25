import { EnquiryForm } from "@/components/enquiry-form";
import { WhatsAppIcon } from "@/components/icons";
import { CheckList, PageHero } from "@/components/ui";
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
      <PageHero
        eyebrow="Quotations"
        title="Request a quotation"
        intro="Describe the work and attach any drawings or photographs. The office you choose will reply to you directly."
      />
      <section className="wrap grid items-start gap-6 py-16 sm:py-20 lg:grid-cols-[1.8fr_1fr]">
        <div className="card p-6 sm:p-9">
          <EnquiryForm kind="quote" services={serviceOptions} />
        </div>
        <aside className="grid gap-6 lg:sticky lg:top-38">
          <div className="on-dark rounded-2xl bg-navy-800 p-7">
            <h2 className="t-3 mb-5">What helps us quote</h2>
            <CheckList items={helpful} className="[&_svg]:text-accent" />
          </div>
          <div className="card p-7">
            <h2 className="t-3">Prefer to talk it through?</h2>
            <div className="mt-5 grid gap-6">
              {officeList.map((office) => (
                <div key={office.id}>
                  <p className="note">{office.city}</p>
                  <a href={telHref(office)} className="text-xl font-extrabold text-ink transition-colors hover:text-accent">
                    {office.phone}
                  </a>
                  <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-3 w-full">
                    <WhatsAppIcon className="text-whatsapp" /> WhatsApp {office.city}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
