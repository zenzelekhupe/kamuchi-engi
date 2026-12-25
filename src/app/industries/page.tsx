import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { PageHero } from "@/components/page-hero";
import { industries } from "@/content/company";
import hero from "@/images/general/malls.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/industries",
  "Industries We Serve",
  "Engineering and maintenance for manufacturing, food and beverage, bottling, commercial property, shopping centres, hotels and healthcare.",
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Industries we serve"
        intro="We work wherever equipment has to keep running: on production lines, in public buildings and in the places people shop, stay and recover."
        image={hero}
      />

      <div className="wrap grid gap-y-24 py-24 lg:gap-y-36 lg:py-36">
        {industries.map((industry, i) => {
          return (
            <section
              key={industry.id}
              id={industry.id}
              aria-labelledby={`${industry.id}-title`}
              className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-end"
            >
              <Image
                src={industry.image}
                alt={industry.alt}
                sizes="(min-width: 1024px) 58vw, 92vw"
                className={`reveal aspect-[4/3] w-full object-cover lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
              />
              <div className="rise lg:col-span-5">
                <h2 id={`${industry.id}-title`} className="t-2">
                  {industry.title}
                </h2>
                <p className="lead mt-5">{industry.text}</p>
                {industry.references && (
                  <div className="mt-7 border-l border-accent pl-5">
                    <p className="label text-body!">Company references</p>
                    <p className="mt-1 font-serif text-[1.35rem] leading-snug text-ink italic">{industry.references.join("; ")}</p>
                  </div>
                )}
                <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                  {industry.services.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="link">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      <Closing />
    </>
  );
}
