import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { industries } from "@/content/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/industries",
  "Industries We Serve",
  "Engineering and maintenance for manufacturing, food and beverage, bottling, commercial property, shopping centres, hotels and healthcare.",
);

/** Unequal pairs, so the page reads as a photo essay. The eight entries use these in turn. */
const places = [
  { box: "lg:[grid-column:full-start/c_8]", ratio: "aspect-[16/10]", text: "lg:pl-[clamp(1.25rem,4.4vw,4rem)]" },
  { box: "lg:mt-48 lg:[grid-column:c_9/main-end]", ratio: "aspect-[4/5]", text: "" },
  { box: "lg:[grid-column:c_1/c_5]", ratio: "aspect-[4/5]", text: "" },
  { box: "lg:mt-32 lg:[grid-column:c_6/full-end]", ratio: "aspect-[16/10]", text: "" },
];

export default function IndustriesPage() {
  return (
    <>
      <section className="sheet pt-14 lg:pt-20">
        <h1 className="t-1 lg:[grid-column:c_1/c_6]">Industries we serve</h1>
        <p className="prose-lead mt-6 text-ink lg:mt-0 lg:[grid-column:c_6/c_12]">
          We work wherever equipment has to keep running: on production lines, in public buildings and in the
          places people shop, stay and recover.
        </p>
      </section>

      <div className="sheet gap-y-20 pt-14 pb-24 lg:gap-y-28 lg:pt-20 lg:pb-40">
        {industries.map((industry, i) => {
          const place = places[i % places.length];
          return (
            <section key={industry.id} id={industry.id} aria-labelledby={`${industry.id}-title`} className={place.box}>
              <Image
                src={industry.image}
                alt={industry.alt}
                preload={i === 0}
                sizes="(min-width: 1024px) 58vw, 92vw"
                className={`w-full object-cover ${i > 1 ? "reveal" : ""} ${place.ratio}`}
              />
              <div className={`max-w-xl ${place.text} ${place.text ? "lg:max-w-2xl" : ""}`}>
                <h2 id={`${industry.id}-title`} className="t-2 mt-6">
                  {industry.title}
                </h2>
                <p className="prose mt-4">{industry.text}</p>
                {industry.references && (
                  <p className="mt-5 leading-snug font-semibold text-ink">
                    <span className="block font-normal text-body">Company references</span>
                    {industry.references.join("; ")}
                  </p>
                )}
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {industry.services.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="link inline-block">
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
