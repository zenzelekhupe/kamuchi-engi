import Link from "next/link";
import { Closing, NotSureCard, ServiceCard } from "@/components/sections";
import { OffsetPhoto, PageHero, SectionHeading } from "@/components/ui";
import { serviceCards, serviceHref, services } from "@/content/services";
import bottleWasher from "@/images/site/bottle-washer.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/services",
  "Engineering and Maintenance Services",
  "Air conditioning, refrigeration, plant and conveyor maintenance, packaging engineering, fabrication, reverse engineering, automation and spare parts.",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Engineering and maintenance services"
        intro="Cool the building, clean the line, fix the machine, make the part. Eight services, one company."
      />

      <section className="wrap grid gap-6 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-3">
        <h2 className="sr-only">All services</h2>
        {services.map((s) => (
          <ServiceCard
            key={s.id}
            id={s.id}
            card={{ title: s.title, text: serviceCards.find((c) => c.href === serviceHref(s.id))!.text, href: serviceHref(s.id), icon: s.icon }}
          />
        ))}
        <NotSureCard />
      </section>

      <section className="bg-sky-soft py-20 sm:py-24">
        <div className="wrap grid items-center gap-x-16 gap-y-14 lg:grid-cols-2">
          <OffsetPhoto
            src={bottleWasher}
            alt="Blue hose laid out beside a bottle washer during cleaning"
            position="50% 65%"
          />
          <div>
            <SectionHeading
              left
              eyebrow="Where it begins"
              title="Industrial cleaning is where our maintenance starts"
              text="Cleaning exposes worn parts, so faults are found and reported while there is still time to plan the repair."
            />
            <Link href="/industrial-cleaning" className="btn btn-red mt-8">
              Industrial cleaning
            </Link>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
