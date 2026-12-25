import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { gallery } from "@/content/gallery";
import { services, type Service } from "@/content/services";
import chillers from "@/images/general/chillers.jpg";
import conveyorBend from "@/images/site/conveyor-bend.jpg";
import conveyorTechnician from "@/images/site/conveyor-technician.jpg";
import rooftopUnit from "@/images/site/rooftop-unit.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/services",
  "Engineering and Maintenance Services",
  "Air conditioning, refrigeration, plant and conveyor maintenance, packaging engineering, fabrication, reverse engineering, automation and spare parts.",
);

const parts = gallery.filter((item) => item.part).slice(0, 12);

type Layout = {
  side: "left" | "right";
  /** A photograph from the profile, set over the edge of the illustration. */
  inset?: { src: StaticImageData; alt: string; caption: string };
};

/** Services not listed here have a composition of their own below. */
const layouts: Record<string, Layout> = {
  "air-conditioning-refrigeration": {
    side: "right",
    inset: { src: rooftopUnit, alt: "Packaged rooftop unit with silver supply and return ducting", caption: "Rooftop unit and ducting" },
  },
  "industrial-plant-maintenance": { side: "left" },
  "conveyor-maintenance-cleaning": {
    side: "right",
    inset: { src: conveyorBend, alt: "Slat chain running round a conveyor bend", caption: "Slat chain conveyor bend" },
  },
  "packaging-engineering": { side: "left" },
  "plant-maintenance-automation": { side: "right" },
};

function Details({ service, dark = false }: { service: Service; dark?: boolean }) {
  const head = `font-semibold [font-stretch:100%] ${dark ? "" : "text-ink"}`;
  return (
    <>
      <p className="prose-lead mt-6">{service.offer}</p>
      <h3 className={`mt-9 ${head}`}>What we offer</h3>
      <ul className={`mt-2 border-t ${dark ? "border-white/30" : "border-line"} sm:columns-2 sm:gap-8`}>
        {service.includes.map((item) => (
          <li
            key={item}
            className={`break-inside-avoid border-b py-2.5 leading-snug ${dark ? "border-white/30" : "border-line text-ink"}`}
          >
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-9 grid gap-8 sm:grid-cols-2">
        {[
          { title: "Problems we address", items: service.problems },
          { title: "What you gain", items: service.benefits },
        ].map((group) => (
          <div key={group.title}>
            <h3 className={head}>{group.title}</h3>
            <ul className="prose mt-2 grid gap-2 leading-snug">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link href="/request-a-quote" className={`btn ${dark ? "btn-light" : "btn-outline"}`}>
          Request a quotation<span className="sr-only"> for {service.title}</span>
        </Link>
        {service.link && (
          <Link href={service.link.href} className={dark ? "link-light" : "link"}>
            {service.link.label}
          </Link>
        )}
      </div>
    </>
  );
}

function Spread({ service, layout }: { service: Service; layout: Layout }) {
  const right = layout.side === "right";
  return (
    <section id={service.id} aria-labelledby={`${service.id}-title`} className="sheet py-14 lg:py-24">
      <div
        className={`bleed lg:row-start-1 lg:self-start ${layout.inset ? "" : "lg:sticky lg:top-[5.25rem]"} ${right ? "lg:[grid-column:c_8/full-end]" : "lg:[grid-column:full-start/c_6]"}`}
      >
        <Image
          src={service.image}
          alt={service.alt}
          sizes="(min-width: 1024px) 44vw, 100vw"
          className="reveal aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
        />
        {layout.inset && (
          <figure className="relative -mt-12 ml-[var(--gutter)] w-[62%] lg:-mt-32 lg:-ml-24 lg:w-[74%]">
            <Image
              src={layout.inset.src}
              alt={layout.inset.alt}
              sizes="(min-width: 1024px) 32vw, 62vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="note mt-3">{layout.inset.caption}</figcaption>
          </figure>
        )}
      </div>
      <div className={`mt-9 lg:row-start-1 lg:mt-0 ${right ? "lg:[grid-column:c_1/c_7]" : "lg:[grid-column:c_7/main-end]"}`}>
        <h2 id={`${service.id}-title`} className="t-2">
          {service.title}
        </h2>
        <Details service={service} />
      </div>
    </section>
  );
}

/** Welding: the photograph fills the section, and the text sits in its dark half. */
function Fabrication({ service }: { service: Service }) {
  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className="on-dark sheet relative isolate my-14 bg-ink text-white lg:my-24"
    >
      <div className="bleed relative h-72 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto lg:!col-start-[c_5]">
        <Image src={service.image} alt={service.alt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover object-[40%_50%]" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-2/3 bg-[linear-gradient(to_right,var(--color-ink)_12%,transparent)] lg:block" />
      </div>
      <div className="py-14 lg:py-28 lg:[grid-column:c_1/c_7]">
        <h2 id={`${service.id}-title`} className="t-1">
          {service.title}
        </h2>
        <Details service={service} dark />
      </div>
    </section>
  );
}

/** Reverse engineering: the components themselves, laid out like a parts tray. */
function PartsTray({ service }: { service: Service }) {
  return (
    <section id={service.id} aria-labelledby={`${service.id}-title`} className="sheet py-14 lg:py-24">
      <div className="lg:[grid-column:c_1/c_7]">
        <h2 id={`${service.id}-title`} className="t-2">
          {service.title}
        </h2>
        <Details service={service} />
      </div>
      <ul className="mt-12 grid grid-cols-3 gap-px self-start bg-line p-px lg:mt-0 lg:[grid-column:c_8/main-end]">
        {parts.map((part) => (
          <li key={part.src.src} className="bg-[#eef2f5] p-2">
            <Image src={part.src} alt={part.title} sizes="(min-width: 1024px) 13vw, 30vw" className="aspect-square w-full object-contain" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Spares({ service }: { service: Service }) {
  return (
    <section id={service.id} aria-labelledby={`${service.id}-title`} className="on-dark sheet mt-14 bg-blue text-white lg:mt-24">
      <div className="bleed relative h-72 lg:h-auto lg:[grid-column:full-start/c_6]">
        <Image src={service.image} alt={service.alt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
      </div>
      <div className="py-14 lg:py-28 lg:[grid-column:c_7/main-end]">
        <h2 id={`${service.id}-title`} className="t-2">
          {service.title}
        </h2>
        <Details service={service} dark />
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section className="on-dark sheet relative bg-navy text-white">
        <div className="pt-14 pb-12 lg:pt-24 lg:pb-24 lg:[grid-column:c_1/c_9]">
          <h1 className="t-1 max-w-2xl">Engineering and maintenance services</h1>
          <p className="prose-lead mt-6 max-w-xl text-[#d8dfe8]">
            Cool the building, clean the line, fix the machine, make the part. Eight services, one company.
          </p>
          <nav aria-label="On this page" className="mt-10 lg:mt-16">
            <ul className="border-t border-white/25 sm:columns-2 sm:gap-10">
              {services.map((s) => (
                <li key={s.id} className="break-inside-avoid border-b border-white/25">
                  <a
                    href={`#${s.id}`}
                    className="t-3 block py-3 font-semibold transition-[padding] duration-300 [font-stretch:90%] hover:pl-3"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="bleed relative h-72 lg:h-auto lg:[grid-column:c_10/full-end]">
          <Image src={chillers} alt="Chiller units seen from above" fill preload sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
        </div>
      </section>

      <div className="lg:pt-8">
        {services.map((service) => {
          if (service.id === "metal-fabrication") return <Fabrication key={service.id} service={service} />;
          if (service.id === "reverse-engineering") return <PartsTray key={service.id} service={service} />;
          if (service.id === "industrial-spare-parts") return <Spares key={service.id} service={service} />;
          return <Spread key={service.id} service={service} layout={layouts[service.id] ?? { side: "right" }} />;
        })}
      </div>

      <section className="sheet items-end py-24 lg:py-36">
        <Image
          src={conveyorTechnician}
          alt="Kamuchi technician cleaning a bottle conveyor"
          sizes="(min-width: 1024px) 24vw, 70vw"
          className="aspect-[4/5] w-[70%] object-cover lg:w-full lg:[grid-column:c_1/c_4]"
        />
        <div className="mt-10 lg:mt-0 lg:[grid-column:c_5/c_12]">
          <h2 className="t-1">Industrial cleaning is where our maintenance starts</h2>
          <Link href="/industrial-cleaning" className="btn btn-red mt-8">
            Industrial cleaning and maintenance
          </Link>
          <p className="note mt-10 max-w-md">
            Colour photographs come from the Kamuchi company profile. Black and white ones illustrate the type of
            work.
          </p>
        </div>
      </section>

      <Closing />
    </>
  );
}
