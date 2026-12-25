import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { services } from "@/content/services";
import chillers from "@/images/general/chillers.jpg";
import conveyorTechnician from "@/images/site/conveyor-technician.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/services",
  "Engineering and Maintenance Services",
  "Air conditioning, refrigeration, plant and conveyor maintenance, packaging engineering, fabrication, reverse engineering, automation and spare parts.",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Engineering and maintenance services" image={chillers} alt="Chiller units seen from above">
        <p>
          Eight service areas that work together, from cooling a building to keeping a bottling line clean,
          maintained and supplied with parts.
        </p>
      </PageHero>

      <nav aria-label="On this page" className="border-b border-line bg-mist">
        <ul className="wrap grid gap-x-8 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block py-1.5 leading-snug font-medium text-ink hover:text-red hover:underline">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap">
        {services.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={`grid gap-10 border-b border-line py-16 last:border-0 lg:gap-16 lg:py-24 ${i % 2 ? "lg:grid-cols-[1.25fr_1fr]" : "lg:grid-cols-[1fr_1.25fr]"}`}
          >
            <div className={i % 2 ? "lg:order-2" : undefined}>
              <Image
                src={s.image}
                alt={s.alt}
                sizes="(min-width: 1024px) 540px, 92vw"
                className={`${i % 2 ? "cut" : "cut-bl"} aspect-[4/3] w-full object-cover lg:sticky lg:top-40`}
              />
            </div>
            <div>
              <h2 id={`${s.id}-title`} className="h-section">
                {s.title}
              </h2>
              <p className="lead mt-5">{s.offer}</p>

              <h3 className="h-sub mt-8">What we offer</h3>
              <ul className="ticks mt-3 grid gap-x-8 gap-y-2 text-ink sm:grid-cols-2">
                {s.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="mt-8 grid gap-8 border-t border-line pt-7 sm:grid-cols-2">
                <div>
                  <h3 className="h-sub">Problems we address</h3>
                  <ul className="mt-3 grid gap-2.5 leading-snug">
                    {s.problems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="h-sub">What you gain</h3>
                  <ul className="mt-3 grid gap-2.5 leading-snug">
                    {s.benefits.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link href="/request-a-quote" className="btn btn-blue">
                  Request a quotation<span className="sr-only"> for {s.title}</span>
                </Link>
                {s.link && (
                  <Link href={s.link.href} className="link">
                    {s.link.label}
                  </Link>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="on-dark bg-ink text-[#d3d8df]">
        <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className="h-section">Industrial cleaning is where our maintenance starts</h2>
            <p className="lead mt-5">
              We clean conveyors, washers and motors, find what is wearing out, and hand your engineers a list
              they can act on.
            </p>
            <Link href="/industrial-cleaning" className="btn btn-light mt-8">
              Industrial cleaning and maintenance
            </Link>
          </div>
          <Image
            src={conveyorTechnician}
            alt="Kamuchi technician cleaning a bottle conveyor"
            sizes="(min-width: 1024px) 340px, 80vw"
            className="cut aspect-[4/5] w-full max-w-[21rem] object-cover"
          />
        </div>
      </section>
      <p className="wrap py-6 text-[0.95rem]">
        Photographs beside the eight services illustrate the type of work. For photographs of our own work, see{" "}
        <Link href="/projects" className="link">
          projects and gallery
        </Link>
        .
      </p>

      <CtaBand />
    </>
  );
}
