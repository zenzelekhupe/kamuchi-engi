import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { PageHero } from "@/components/page-hero";
import { gallery } from "@/content/gallery";
import { serviceOptions, services, type Service } from "@/content/services";
import hero from "@/images/general/manufacturing.jpg";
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

/** Photographs from the company profile, set over the corner of the illustration. */
const insets: Record<string, { src: StaticImageData; alt: string }> = {
  "air-conditioning-refrigeration": { src: rooftopUnit, alt: "Packaged rooftop unit with silver supply and return ducting" },
  "conveyor-maintenance-cleaning": { src: conveyorBend, alt: "Slat chain running round a conveyor bend" },
};

function Details({ service }: { service: Service }) {
  const query = serviceOptions.includes(service.title) ? `?service=${encodeURIComponent(service.title)}` : "";
  return (
    <>
      <h2 id={`${service.id}-title`} className="t-2">
        {service.title}
      </h2>
      <p className="lead mt-6">{service.offer}</p>
      <h3 className="label mt-10">What we offer</h3>
      <ul className="mt-3 border-t border-line sm:columns-2 sm:gap-8">
        {service.includes.map((item) => (
          <li key={item} className="break-inside-avoid border-b border-line py-2.5 leading-snug text-ink">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {[
          { title: "Problems we address", items: service.problems },
          { title: "What you gain", items: service.benefits },
        ].map((group) => (
          <div key={group.title}>
            <h3 className="label">{group.title}</h3>
            <ul className="note mt-3 grid gap-2">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-11 flex flex-wrap items-center gap-x-9 gap-y-6">
        <Link href={`/request-a-quote${query}`} className="btn btn-outline">
          Request a quotation<span className="sr-only"> for {service.title}</span>
        </Link>
        {service.link && (
          <Link href={service.link.href} className="link">
            {service.link.label}
          </Link>
        )}
      </div>
    </>
  );
}

/** Photograph and text side by side, changing sides and ground down the page. */
function Spread({ service, flip, tint }: { service: Service; flip: boolean; tint: boolean }) {
  const inset = insets[service.id];
  return (
    <section id={service.id} aria-labelledby={`${service.id}-title`} className={tint ? "bg-ivory" : ""}>
      <div className="wrap grid gap-x-20 gap-y-12 py-20 lg:grid-cols-2 lg:items-center lg:py-32">
        <div className={`relative ${inset ? "mr-6 mb-12 lg:mr-10" : ""} ${flip ? "lg:order-2" : ""}`}>
          <Image
            src={service.image}
            alt={service.alt}
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="reveal aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
          />
          {inset && (
            <Image
              src={inset.src}
              alt={inset.alt}
              sizes="(min-width: 1024px) 24vw, 50vw"
              className={`absolute -right-6 -bottom-12 aspect-[4/3] w-[55%] border-8 object-cover lg:-right-10 ${tint ? "border-ivory" : "border-white"}`}
            />
          )}
        </div>
        <div className="rise">
          <Details service={service} />
        </div>
      </div>
    </section>
  );
}

/** Welding: the photograph fills the section, and the text sits in its dark half. */
function Fabrication({ service }: { service: Service }) {
  return (
    <section id={service.id} aria-labelledby={`${service.id}-title`} className="on-dark relative isolate overflow-hidden bg-night">
      <div className="relative h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-2/3">
        <Image src={service.image} alt={service.alt} fill sizes="(min-width: 1024px) 67vw, 100vw" className="object-cover object-[40%_50%]" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-2/3 bg-[linear-gradient(to_right,var(--color-night)_8%,transparent)] lg:block" />
      </div>
      <div className="wrap py-20 lg:py-36">
        <div className="lg:w-1/2 lg:pr-10">
          <Details service={service} />
        </div>
      </div>
    </section>
  );
}

/** Reverse engineering: the components themselves, laid out like a parts tray. */
function PartsTray({ service }: { service: Service }) {
  return (
    <section id={service.id} aria-labelledby={`${service.id}-title`} className="bg-ivory">
      <div className="wrap grid gap-x-20 gap-y-12 py-20 lg:grid-cols-2 lg:items-center lg:py-32">
        <ul className="grid grid-cols-3 gap-px bg-line p-px">
          {parts.map((part) => (
            <li key={part.src.src} className="bg-[#eef2f5] p-2 lg:p-4">
              <Image src={part.src} alt={part.title} sizes="(min-width: 1024px) 14vw, 30vw" className="aspect-square w-full object-contain" />
            </li>
          ))}
        </ul>
        <div className="rise">
          <Details service={service} />
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Engineering and maintenance services"
        intro="Cool the building, clean the line, fix the machine, make the part. Eight services, one company."
        image={hero}
      />

      <nav aria-label="On this page" className="bg-ivory">
        <ul className="wrap grid gap-x-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
          {services.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="t-3 flex h-full items-center border-b border-line py-5 text-[1.4rem]! text-ink transition-[color,padding] duration-500 hover:pl-2 hover:text-accent"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((service, i) => {
        if (service.id === "metal-fabrication") return <Fabrication key={service.id} service={service} />;
        if (service.id === "reverse-engineering") return <PartsTray key={service.id} service={service} />;
        return <Spread key={service.id} service={service} flip={i % 2 === 0} tint={i % 2 === 1} />;
      })}

      <section className="on-dark bg-night">
        <div className="wrap grid gap-x-20 gap-y-12 py-24 lg:grid-cols-12 lg:items-center lg:py-32">
          <Image
            src={conveyorTechnician}
            alt="Kamuchi technician cleaning a bottle conveyor"
            sizes="(min-width: 1024px) 30vw, 70vw"
            className="aspect-[4/5] w-3/4 object-cover lg:col-span-4 lg:w-full"
          />
          <div className="rise lg:col-span-8">
            <p className="eyebrow mb-6">Where it begins</p>
            <h2 className="t-1 max-w-2xl">Industrial cleaning is where our maintenance starts</h2>
            <Link href="/industrial-cleaning" className="btn btn-light mt-9">
              Industrial cleaning
            </Link>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
