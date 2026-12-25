import Image from "next/image";
import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { IndustryPanels } from "@/components/industry-panels";
import { QuoteFinder } from "@/components/quote-finder";
import { ReferenceWall } from "@/components/reference-wall";
import { SectionHead } from "@/components/section-head";
import { Words } from "@/components/words";
import { benefits, references, vision } from "@/content/company";
import { serviceCards, serviceOptions, services } from "@/content/services";
import { email, officeList, telHref, whatsappHref } from "@/content/site";
import heroImage from "@/images/general/hero-bottling.jpg";
import pipework from "@/images/general/plant-maintenance.jpg";
import welding from "@/images/general/fabrication.jpg";
import bottleWasher from "@/images/site/bottle-washer.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import conveyorScrub from "@/images/site/conveyor-scrub.jpg";
import conveyorSlime from "@/images/site/conveyor-slime.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/",
  "Industrial Maintenance, Refrigeration and Packaging Engineering",
  "Kamuchi Engineering provides industrial maintenance, refrigeration, air conditioning and packaging engineering from Johannesburg and Lusaka.",
);

const facts = [
  ["24-hour", "service, with a guaranteed response time"],
  ["2", "offices, in Johannesburg and Lusaka"],
  [String(services.length), "engineering and maintenance services"],
  [String(references.length), "company references"],
];

const plantFloor = [
  { src: conveyorSlime, title: "What we find", text: "Slime built up on conveyor legs and frames", alt: "Conveyor legs and frames coated in slime above a wet red floor", position: "50% 62%" },
  { src: cleaningInPlace, title: "Cleaning in place", text: "A Kamuchi technician cleaning between machines", alt: "Kamuchi technician in a hard hat and blue overalls cleaning between machines", position: "50% 30%" },
  { src: bottleWasher, title: "Bottle washer", text: "Bottle washer cleaning in progress", alt: "Blue hose laid out beside a bottle washer during cleaning", position: "50% 60%" },
];

export default function HomePage() {
  const [lead, ...cards] = serviceCards;

  return (
    <>
      <section className="on-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-night">
        <Image
          src={heroImage}
          alt="Rows of green glass bottles moving along a wide bottling conveyor"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="slow-zoom -z-20 object-cover object-[60%_50%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(10_11_13/0.9),rgb(10_11_13/0.5)_60%,rgb(10_11_13/0.55))]"
        />
        <div className="wrap pt-36 pb-24 lg:pb-14">
          <h1 className="t-hero">
            <span className="block">
              <Words text="Engineering excellence." />
            </span>{" "}
            <span className="block">
              <Words text="Industrial reliability." />
            </span>{" "}
            <span className="block">
              <Words text="Sustainable performance." />
            </span>
          </h1>
          <p className="lead fade-in mt-7 max-w-xl text-white/85">
            Kamuchi Engineering delivers integrated engineering, industrial maintenance, refrigeration and
            packaging solutions that improve operational efficiency, extend equipment life and keep businesses
            running.
          </p>
          <div className="fade-in mt-9 flex flex-wrap gap-4">
            <Link href="/request-a-quote" className="btn btn-light">
              Request a quotation
            </Link>
            <Link href="/services" className="btn btn-outline">
              Explore our services
            </Link>
          </div>
          <div className="fade-in mt-12">
            <QuoteFinder />
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="wrap grid gap-x-16 gap-y-8 py-24 lg:grid-cols-12 lg:py-36">
          <div className="rise lg:col-span-7">
            <p className="eyebrow mb-6">Kamuchi Engineering</p>
            <h2 className="t-1">
              We keep buildings cool and production lines clean, and we make and supply the parts that keep them
              moving.
            </h2>
          </div>
          <div className="rise lg:col-span-5 lg:pt-12">
            <p className="lead">
              We work for domestic, commercial and industrial clients, in both the private and public sectors. Our
              engineers are qualified and experienced, and backed by a management team with complementary skills.
              Cooling, maintenance, fabrication and parts all come from one company.
            </p>
            <Link href="/about" className="link mt-9">
              About Kamuchi Engineering
            </Link>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px bg-line lg:col-span-12 lg:mt-14 lg:grid-cols-4">
            {facts.map(([figure, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end bg-ivory py-7 px-4 sm:p-8 lg:p-10">
                <dt className="note mt-3">{label}</dt>
                <dd className="font-serif text-[clamp(2.4rem,1.6rem+3vw,4rem)] leading-none whitespace-nowrap text-ink lining-nums">
                  {figure}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-24 lg:py-36">
        <SectionHead
          eyebrow="What we do"
          title="From the chiller on the roof to the roller on the line."
          link={{ href: "/services", label: "All services" }}
        />
        <Link href={lead.href} className="group block">
          <div className="overflow-hidden">
            <Image
              src={lead.image}
              alt={lead.alt}
              sizes="(min-width: 1440px) 1344px, 94vw"
              className="reveal aspect-[4/3] w-full object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.03] lg:aspect-[21/9]"
            />
          </div>
          <div className="mt-6 grid gap-2 border-b border-line pb-7 lg:grid-cols-2 lg:items-baseline">
            <h3 className="t-2 transition-colors duration-500 group-hover:text-accent">{lead.title}</h3>
            <p className="max-w-lg lg:justify-self-end">{lead.text}</p>
          </div>
        </Link>
        <ul className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-y-16">
          {cards.map((card) => (
            <li key={card.title} className="rise">
              <Link href={card.href} className="group block">
                <div className="overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-1000 ease-luxe group-hover:scale-105 sm:aspect-[4/5]"
                  />
                </div>
                <h3 className="t-3 mt-5 transition-colors duration-500 group-hover:text-accent">{card.title}</h3>
                <p className="note mt-3 border-t border-line pt-3">{card.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark bg-night">
        <div className="wrap py-24 lg:py-36">
          <SectionHead
            eyebrow="On the plant floor"
            title="A clean machine shows you what is about to fail."
            intro="Kamuchi was formed to take contamination off machinery, and most machines are cleaned while production keeps running. Then the worn parts show. We make the minor repairs and give your engineering department a list of everything else that needs scheduling."
            link={{ href: "/industrial-cleaning", label: "See how the process works" }}
          />
          <ul tabIndex={0} aria-label="Photographs from the plant floor" className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
            {plantFloor.map((photo) => (
              <li key={photo.title} className="relative w-[78vw] max-w-[24rem] shrink-0 snap-start lg:w-auto lg:max-w-none">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(min-width: 1024px) 30vw, 78vw"
                  className="aspect-[4/5] w-full object-cover"
                  style={{ objectPosition: photo.position }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgb(10_11_13/0.9),transparent)] p-6 pt-24 lg:p-8 lg:pt-28">
                  <h3 className="t-3">{photo.title}</h3>
                  <p className="note mt-1 text-white/85">{photo.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="wrap py-24 lg:py-36">
          <SectionHead
            eyebrow="Industries"
            title="From bottling halls to hospital wards."
            link={{ href: "/industries", label: "Industries we serve" }}
          />
          <IndustryPanels />
        </div>
      </section>

      <section className="wrap grid gap-x-20 gap-y-16 py-24 lg:grid-cols-2 lg:items-center lg:py-40">
        <div className="relative mr-6 mb-14 lg:mr-10">
          <Image
            src={pipework}
            alt="Blue motor and stainless pipework in a processing plant"
            sizes="(min-width: 1024px) 44vw, 90vw"
            className="reveal aspect-[4/5] w-full object-cover"
          />
          <Image
            src={conveyorScrub}
            alt="Kamuchi team members scrubbing conveyor supports over a bucket of water"
            sizes="(min-width: 1024px) 22vw, 50vw"
            className="absolute -right-6 -bottom-14 aspect-square w-1/2 border-8 border-white object-cover object-[50%_35%] lg:-right-10"
          />
        </div>
        <div className="rise">
          <p className="eyebrow mb-6">About the company</p>
          <h2 className="t-2">Most failures start with maintenance nobody had time for.</h2>
          <p className="lead mt-8">
            Kamuchi began with an observation about production plants: most equipment failures come from a lack of
            effective maintenance, because the people responsible for it are already overwhelmed. Cleaning is the
            first form of maintenance, so that is where we started.
          </p>
          <figure className="mt-10 border-l border-accent pl-6">
            <blockquote className="font-serif text-[1.65rem] leading-snug text-ink italic">“{vision}”</blockquote>
            <figcaption className="label mt-4 text-body!">Our vision</figcaption>
          </figure>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/about" className="btn btn-outline">
              About us
            </Link>
            <Link href="/health-safety" className="btn btn-outline">
              Health &amp; safety
            </Link>
          </div>
        </div>
      </section>

      <section className="on-dark relative isolate overflow-hidden bg-night">
        <Image src={welding} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="wrap py-24 lg:py-36">
          <SectionHead eyebrow="Why choose Kamuchi" title="What a maintained plant gives back." />
          <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.title} className="group bg-[rgb(17_18_21/0.93)] p-8 transition-colors duration-700 hover:bg-[#25262b] lg:p-9">
                <dt className="t-3 text-ink lg:min-h-[2.3em]">{b.title}</dt>
                <dd className="note mt-4">{b.text}</dd>
                <span aria-hidden="true" className="mt-7 block h-px w-10 bg-accent transition-[width] duration-700 group-hover:w-24" />
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-24 lg:py-36">
        <h2 className="eyebrow mb-8 text-center font-semibold">Company references</h2>
        <ReferenceWall />
      </section>

      <section id="contact" className="on-dark bg-night">
        <div className="wrap grid gap-16 py-24 lg:grid-cols-2 lg:py-32">
          <div className="rise">
            <p className="eyebrow mb-5">Contact</p>
            <h2 className="t-1">Tell us what is giving you trouble.</h2>
            <p className="lead mt-6 max-w-lg">
              Call or WhatsApp the office nearest to your site, or send the details here and we will tell you what
              we would do about it.
            </p>
            <ul className="mt-12 grid gap-9">
              {officeList.map((office) => (
                <li key={office.id} className="border-t border-line pt-6">
                  <h3 className="label text-body!">
                    {office.city}, {office.country}
                  </h3>
                  <a href={telHref(office)} className="t-2 mt-1 inline-block font-serif text-ink lining-nums transition-colors hover:text-accent">
                    {office.phone}
                  </a>
                  <p className="mt-3">
                    <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="link">
                      WhatsApp {office.city}
                    </a>
                  </p>
                </li>
              ))}
              <li className="border-t border-line pt-6">
                <h3 className="label text-body!">Email</h3>
                <a href={`mailto:${email}`} className="mt-1 inline-block font-serif text-[1.9rem] text-ink transition-colors hover:text-accent">
                  {email}
                </a>
              </li>
            </ul>
          </div>
          <div className="border border-line p-6 sm:p-12 lg:ml-8">
            <h2 className="t-3 mb-9">Send us a message</h2>
            <EnquiryForm kind="contact" services={serviceOptions} />
          </div>
        </div>
      </section>
    </>
  );
}
