import { EnquiryForm } from "@/components/enquiry-form";
import { OfficeCard } from "@/components/office-card";
import { serviceOptions } from "@/content/services";
import { email, officeList } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/contact",
  "Contact Our Johannesburg and Lusaka Offices",
  "Call, WhatsApp or email Kamuchi Engineering. Johannesburg, South Africa: +27 82 793 0342. Lusaka, Zambia: +260 97 542 7800.",
);

export default function ContactPage() {
  return (
    <>
      <section className="bg-mist">
        <div className="wrap py-14 lg:py-20">
          <h1 className="h-page">Contact our Johannesburg and Lusaka offices</h1>
          <p className="lead mt-4 max-w-2xl">
            Call or WhatsApp the office nearest to your site. Both offices answer email at{" "}
            <a href={`mailto:${email}`} className="link">
              {email}
            </a>
            .
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {officeList.map((office) => (
              <OfficeCard key={office.id} office={office} />
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry" className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-20 lg:py-24">
        <div>
          <h2 className="h-section">Send an enquiry</h2>
          <p className="mt-4 max-w-md">
            Tell us what you need and where. We mark enquiries from Zambia for our Lusaka office,
            and all others for Johannesburg.
          </p>
        </div>
        <EnquiryForm kind="contact" services={serviceOptions} />
      </section>
    </>
  );
}
