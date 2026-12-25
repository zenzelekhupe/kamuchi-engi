import { EnquiryForm } from "@/components/enquiry-form";
import { OfficeCard } from "@/components/office-card";
import { PageHero, SectionHeading } from "@/components/ui";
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
      <PageHero
        eyebrow="Contact"
        title="Contact our Johannesburg and Lusaka offices"
        intro="Call or WhatsApp the office nearest to your site."
      />

      <section aria-label="Our offices" className="wrap grid gap-6 py-16 sm:py-20 lg:grid-cols-2">
        {officeList.map((office) => (
          <OfficeCard key={office.id} office={office} />
        ))}
      </section>

      <section id="enquiry" className="bg-sky-soft py-16 sm:py-20">
        <div className="wrap grid items-start gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-38">
            <SectionHeading
              left
              eyebrow="Enquiries"
              title="Send an enquiry"
              text="Tell us what you need and where. We mark enquiries from Zambia for our Lusaka office, and all others for Johannesburg."
            />
          </div>
          <div className="card p-6 sm:p-9">
            <EnquiryForm kind="contact" services={serviceOptions} />
          </div>
        </div>
      </section>
    </>
  );
}
