import { EnquiryForm } from "@/components/enquiry-form";
import { OfficeCard } from "@/components/office-card";
import { serviceOptions } from "@/content/services";
import { officeList } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/contact",
  "Contact Our Johannesburg and Lusaka Offices",
  "Call, WhatsApp or email Kamuchi Engineering. Johannesburg, South Africa: +27 82 793 0342. Lusaka, Zambia: +260 97 542 7800.",
);

export default function ContactPage() {
  return (
    <>
      <section>
        <div className="sheet py-12 lg:py-16">
          <h1 className="t-1 lg:[grid-column:c_1/c_9]">Contact our Johannesburg and Lusaka offices</h1>
          <p className="prose-lead mt-5 lg:mt-0 lg:self-end lg:[grid-column:c_9/main-end]">
            Call or WhatsApp the office nearest to your site.
          </p>
        </div>
        <div className="grid lg:grid-cols-[1.12fr_1fr]">
          {officeList.map((office, i) => (
            <OfficeCard
              key={office.id}
              office={office}
              className={`px-[clamp(1.25rem,4.4vw,4rem)] py-14 lg:py-20 ${i ? "bg-navy lg:mt-20" : "bg-blue lg:mb-20"}`}
            />
          ))}
        </div>
      </section>

      <section id="enquiry" className="sheet pt-20 pb-24 lg:pt-20 lg:pb-36">
        <div className="lg:sticky lg:top-36 lg:self-start lg:[grid-column:c_1/c_5]">
          <h2 className="t-2">Send an enquiry</h2>
          <p className="prose mt-5 max-w-sm">
            Tell us what you need and where. We mark enquiries from Zambia for our Lusaka office, and all others
            for Johannesburg.
          </p>
        </div>
        <div className="mt-10 lg:mt-1 lg:[grid-column:c_6/main-end]">
          <EnquiryForm kind="contact" services={serviceOptions} />
        </div>
      </section>
    </>
  );
}
