import { EnquiryForm } from "@/components/enquiry-form";
import { OfficeCard } from "@/components/office-card";
import { PageHero } from "@/components/page-hero";
import { serviceOptions } from "@/content/services";
import { officeList } from "@/content/site";
import hero from "@/images/general/chillers.jpg";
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
        image={hero}
        position="50% 45%"
        small
      />

      <section className="on-dark bg-night">
        <div className="wrap py-16 lg:py-24">
          <div className="grid gap-px bg-line lg:grid-cols-2">
            {officeList.map((office) => (
              <OfficeCard key={office.id} office={office} />
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry" className="bg-ivory">
        <div className="wrap grid gap-x-20 gap-y-12 py-24 lg:grid-cols-12 lg:py-32">
          <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <p className="eyebrow mb-6">Enquiries</p>
            <h2 className="t-1">Send an enquiry</h2>
            <p className="lead mt-6 max-w-md">
              Tell us what you need and where. We mark enquiries from Zambia for our Lusaka office, and all others
              for Johannesburg.
            </p>
          </div>
          <div className="bg-white p-6 sm:p-12 lg:col-span-7">
            <EnquiryForm kind="contact" services={serviceOptions} />
          </div>
        </div>
      </section>
    </>
  );
}
