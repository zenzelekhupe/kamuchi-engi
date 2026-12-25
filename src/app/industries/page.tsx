import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { industries } from "@/content/company";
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
      />

      <section aria-label="Industries" className="wrap grid gap-6 py-16 sm:py-20 md:grid-cols-2">
        {industries.map((industry) => (
          <article key={industry.id} id={industry.id} className="card flex flex-col overflow-hidden">
            <Image
              src={industry.image}
              alt={industry.alt}
              sizes="(min-width: 768px) 38rem, 92vw"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <h2 className="t-2">{industry.title}</h2>
              <p className="mt-3">{industry.text}</p>
              {industry.references && (
                <p className="note mt-5 rounded-xl bg-navy-50 px-4 py-3">
                  <span className="font-bold text-ink">Company references:</span> {industry.references.join("; ")}
                </p>
              )}
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {industry.services.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="block rounded-full border border-navy-200 px-4 py-2 text-[0.88rem] leading-snug font-semibold text-ink transition-colors hover:border-blue hover:bg-navy-50"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <Closing />
    </>
  );
}
