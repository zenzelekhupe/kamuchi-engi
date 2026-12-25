import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { industries } from "@/content/company";
import manufacturing from "@/images/general/manufacturing.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/industries",
  "Industries We Serve",
  "Engineering and maintenance for manufacturing, food and beverage, bottling, commercial property, shopping centres, hotels and healthcare.",
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero title="Industries we serve" image={manufacturing} alt="Conveyors running through a modern factory">
        <p>
          We work wherever equipment has to keep running: on production lines, in public buildings and in the
          places people shop, stay and recover.
        </p>
      </PageHero>

      <div className="wrap grid gap-x-12 gap-y-16 py-20 lg:grid-cols-2 lg:py-28">
        {industries.map((industry) => (
          <section key={industry.id} id={industry.id} aria-labelledby={`${industry.id}-title`}>
            <Image
              src={industry.image}
              alt={industry.alt}
              sizes="(min-width: 1024px) 590px, 92vw"
              className="cut aspect-[16/9] w-full object-cover"
            />
            <h2 id={`${industry.id}-title`} className="mt-6 text-[1.55rem] leading-tight">
              {industry.title}
            </h2>
            <p className="mt-3">{industry.text}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              {industry.services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="link inline-block py-0.5">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            {industry.references && (
              <div className="mt-5 border-l-4 border-red pl-4 leading-snug">
                <h3 className="text-[1rem]">Company references</h3>
                <p className="mt-1">{industry.references.join("; ")}</p>
              </div>
            )}
          </section>
        ))}
      </div>

      <CtaBand />
    </>
  );
}
