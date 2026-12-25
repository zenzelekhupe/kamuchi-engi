import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Flag } from "@/components/flag";
import { ServiceTile } from "@/components/service-tile";
import { benefits, industries, references } from "@/content/company";
import { serviceCards } from "@/content/services";
import { officeList, telHref, whatsappHref } from "@/content/site";
import heroImage from "@/images/general/hero-bottling.jpg";
import bottleWasher from "@/images/site/bottle-washer.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import conveyorSlime from "@/images/site/conveyor-slime.jpg";
import conveyorTechnician from "@/images/site/conveyor-technician.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/",
  "Industrial Maintenance, Refrigeration and Packaging Engineering",
  "Kamuchi Engineering provides industrial maintenance, refrigeration, air conditioning and packaging engineering from Johannesburg and Lusaka.",
);

const highlights = [
  { title: "Experienced engineering personnel", text: "A qualified team with complementary management skills." },
  { title: "Integrated engineering solutions", text: "Cooling, maintenance, fabrication and parts from one company." },
  { title: "Cost-effective service delivery", text: "Solutions priced so clients can concentrate on their business." },
  { title: "Industrial maintenance expertise", text: "Specialists in equipment cleanliness and bottling lines." },
  { title: "South African and Zambian operations", text: "Offices in Johannesburg and Lusaka." },
];

export default function HomePage() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-ink text-white">
        <Image
          src={heroImage}
          alt="Rows of green glass bottles moving along a wide bottling conveyor"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="settle -z-10 object-cover object-[60%_50%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-ink/75 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(24_27_32/0.94)_0%,rgb(24_27_32/0.88)_45%,rgb(24_27_32/0.2)_82%)]"
        />
        <div className="wrap flex min-h-[33rem] flex-col justify-center py-16 sm:py-20 lg:min-h-[min(44rem,calc(100svh-8rem))] lg:pb-40">
          <h1 className="h-display max-w-[56rem]">
            <span className="block">Engineering Excellence.</span>{" "}
            <span className="block">Industrial Reliability.</span>{" "}
            <span className="block">Sustainable Performance.</span>
          </h1>
          <p className="lead mt-6 max-w-[38rem] text-[#e7eaee]">
            Kamuchi Engineering delivers integrated engineering, industrial maintenance, refrigeration and
            packaging solutions designed to improve operational efficiency, extend equipment life and keep
            businesses running.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/request-a-quote" className="btn btn-red">
              Request a Quotation
            </Link>
            <Link href="/services" className="btn btn-light">
              Explore Our Services
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact Our Team
            </Link>
          </div>
        </div>

        <div className="relative lg:absolute lg:right-0 lg:bottom-0">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 -left-7 hidden w-full origin-bottom-left -skew-x-45 bg-red lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 origin-bottom-left bg-blue lg:right-[-12rem] lg:-skew-x-45 lg:border-l-[10px] lg:border-white"
          />
          <div className="relative grid sm:grid-cols-2 lg:gap-6 lg:py-1 lg:pr-[max(6.5rem,calc((100vw-80rem)/2+1.25rem))] lg:pl-36 xl:pl-44">
            {officeList.map((office) => (
              <div
                key={office.id}
                className="border-white/25 px-5 py-5 leading-snug not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l lg:px-0 lg:not-first:border-l-0"
              >
                <p className="flex items-center gap-2.5">
                  <Flag code={office.countryCode} className="h-4 w-6" />
                  {office.city}
                </p>
                <a href={telHref(office)} className="mt-1 inline-block py-0.5 text-[1.3rem] font-bold whitespace-nowrap hover:underline">
                  {office.phone}
                </a>
                <br />
                <a
                  href={whatsappHref(office)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 underline underline-offset-4 hover:no-underline"
                >
                  WhatsApp {office.city}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="h-section">One engineering partner for your buildings, plant and production line</h2>
          <p className="lead mt-6">
            Kamuchi Engineering provides engineering services to domestic, commercial and industrial clients
            in both the private and public sectors.
          </p>
          <p className="mt-4">
            We install, service and repair air conditioning and refrigeration. We maintain and clean
            production equipment, with particular experience on bottling lines. We also fabricate, reproduce
            and supply the parts that keep machinery moving.
          </p>
          <Link href="/about" className="btn btn-outline mt-8">
            About Kamuchi Engineering
          </Link>
        </div>
        <dl className="self-center border-t-4 border-blue">
          {highlights.map((h) => (
            <div key={h.title} className="border-b border-line py-4">
              <dt className="h-sub font-bold text-ink">{h.title}</dt>
              <dd className="mt-1">{h.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="h-section max-w-xl">Our core services</h2>
            <Link href="/services" className="link">
              Compare all services
            </Link>
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
            {serviceCards.map((service, i) => (
              <li
                key={service.title}
                className={i < 2 ? "lg:col-span-6" : i < 5 ? "lg:col-span-4" : "lg:col-span-3"}
              >
                <ServiceTile service={service} size={i < 2 ? "large" : i < 5 ? "medium" : "small"} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark overflow-hidden bg-ink py-20 text-[#d3d8df] lg:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-section">A clean machine shows you what is about to fail</h2>
            <p className="lead mt-6">
              Kamuchi was formed to remove microbial, chemical and physical contamination from machinery. Most
              machines are cleaned while production keeps running, with safety officers and experienced machine
              specialists on the floor.
            </p>
            <p className="mt-4">
              As the dirt comes off, worn parts show. We make minor repairs and give your engineering
              department a list of everything else that needs scheduling.
            </p>
            <Link href="/industrial-cleaning" className="btn btn-light mt-8">
              See how the process works
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <figure className="mt-12">
              <Image
                src={conveyorSlime}
                alt="Conveyor legs and frames coated in slime on a red factory floor"
                sizes="(min-width: 1024px) 290px, 45vw"
                className="cut-bl aspect-[3/4] w-full object-cover object-[50%_62%]"
              />
              <figcaption className="mt-3 text-[0.97rem]">Before cleaning: slime on conveyor legs</figcaption>
            </figure>
            <figure>
              <Image
                src={conveyorTechnician}
                alt="Kamuchi technician in blue overalls cleaning a bottle conveyor"
                sizes="(min-width: 1024px) 290px, 45vw"
                className="cut aspect-[3/4] w-full object-cover"
              />
              <figcaption className="mt-3 text-[0.97rem]">Cleaning and maintenance under way at line 2</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="h-section">Why choose Kamuchi?</h2>
        <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="border-t border-line py-6">
              <dt className="h-sub font-bold text-ink">{b.title}</dt>
              <dd className="mt-2">{b.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-blue-tint">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-24">
          <div>
            <h2 className="h-section">Industries we serve</h2>
            <p className="mt-5 max-w-sm">
              From bottling halls to hospital wards, the work changes but the aim is the same: equipment that
              keeps running.
            </p>
            <Link href="/industries" className="btn btn-blue mt-7">
              See work by industry
            </Link>
          </div>
          <ul className="grid content-start sm:grid-cols-2 sm:gap-x-10">
            {industries.map((industry) => (
              <li key={industry.id} className="border-b border-blue/30">
                <Link
                  href={`/industries#${industry.id}`}
                  className="block py-4 text-[1.2rem] leading-snug font-semibold text-ink transition-colors hover:text-red"
                >
                  {industry.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <h2 className="h-section">Company references</h2>
            <p className="mt-4 max-w-xl">
              Selected references from the Kamuchi Engineering company profile, across both countries.
            </p>
            <ul className="mt-8 grid border-t-4 border-ink sm:grid-cols-2 sm:gap-x-10">
              {references.map((r) => (
                <li key={r.name} className="border-b border-line py-3 leading-snug">
                  <span className="font-semibold text-ink">{r.name}</span>
                  {r.place && <span>, {r.place}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 content-start gap-4 lg:pt-3">
            <Image
              src={cleaningInPlace}
              alt="Kamuchi technician in a hard hat cleaning between machines"
              sizes="(min-width: 1024px) 240px, 45vw"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <Image
              src={bottleWasher}
              alt="Bottle washer area being washed down"
              sizes="(min-width: 1024px) 240px, 45vw"
              className="cut mt-10 aspect-[4/5] w-full object-cover"
            />
            <Link href="/projects" className="link col-span-2 mt-2">
              View the project gallery
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
