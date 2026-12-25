import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { IndustryStrip } from "@/components/industry-strip";
import { ReferenceWall } from "@/components/reference-wall";
import { ServiceIndex } from "@/components/service-index";
import { benefits } from "@/content/company";
import { serviceCards } from "@/content/services";
import heroImage from "@/images/general/hero-bottling.jpg";
import bottleWasher from "@/images/site/bottle-washer.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import conveyorFrame from "@/images/site/conveyor-frame.jpg";
import conveyorSlime from "@/images/site/conveyor-slime.jpg";
import conveyorTechnician from "@/images/site/conveyor-technician.jpg";
import motorSoot from "@/images/site/motor-soot.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/",
  "Industrial Maintenance, Refrigeration and Packaging Engineering",
  "Kamuchi Engineering provides industrial maintenance, refrigeration, air conditioning and packaging engineering from Johannesburg and Lusaka.",
);

const highlights = [
  { title: "Experienced people.", text: "Our engineers are qualified and experienced, and backed by a management team with complementary skills." },
  { title: "One company for the whole job.", text: "Cooling, maintenance, fabrication and parts all come from us." },
  { title: "Affordable by design.", text: "We price our work so you can concentrate on your own business." },
  { title: "At home on the plant floor.", text: "Equipment cleanliness and bottling lines are our specialities." },
  { title: "Two countries.", text: "We run offices in Johannesburg, South Africa and Lusaka, Zambia." },
];

export default function HomePage() {
  return (
    <>
      {/* The mono panorama sets the scene; the colour photograph is Kamuchi at work. */}
      <section className="sheet lg:grid-rows-[auto_auto]">
        <div className="bleed on-dark sheet relative isolate min-h-[31rem] content-end overflow-hidden bg-ink lg:row-start-1 lg:h-[min(70svh,43rem)]">
          <Image
            src={heroImage}
            alt="Rows of glass bottles moving along a wide bottling conveyor"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="-z-20 object-cover object-[62%_50%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/55" />
          <h1 className="t-hero pb-20 lg:[grid-column:main-start/c_11] lg:pb-14">
            <span className="block">Engineering excellence.</span>{" "}
            <span className="block sm:ml-[0.9em]">Industrial reliability.</span>{" "}
            <span className="block sm:ml-[1.8em]">Sustainable performance.</span>
          </h1>
        </div>

        <figure className="relative z-10 -mt-12 ml-auto w-[62vw] max-w-[22rem] !col-end-[full-end] lg:row-span-2 lg:row-start-1 lg:m-0 lg:mt-[min(38svh,23rem)] lg:w-auto lg:max-w-none lg:[grid-column:c_10/full-end]">
          <Image
            src={cleaningInPlace}
            alt="Kamuchi technician in a hard hat and blue overalls cleaning between machines"
            loading="eager"
            sizes="(min-width: 1024px) 30vw, 62vw"
            className="aspect-[4/5] w-full object-cover object-[50%_12%]"
          />
          <figcaption className="note mt-3 pr-5">Cleaning in place</figcaption>
        </figure>

        <div className="mt-10 lg:row-start-2 lg:mt-14 lg:[grid-column:main-start/c_8]">
          <p className="prose-lead text-ink">
            Kamuchi Engineering delivers integrated engineering, industrial maintenance, refrigeration and
            packaging solutions that improve operational efficiency, extend equipment life and keep businesses
            running.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/request-a-quote" className="btn btn-red">
              Request a quotation
            </Link>
            <Link href="/services" className="link">
              Explore our services
            </Link>
            <Link href="/contact" className="link">
              Contact our team
            </Link>
          </div>
        </div>
      </section>

      <section className="sheet gap-y-10 py-24 lg:gap-y-16 lg:py-40">
        <h2 className="t-2 lg:[grid-column:c_1/c_10]">
          We keep buildings cool and production lines clean, and we make and supply the parts that keep them
          moving.
        </h2>
        <p className="lg:[grid-column:c_1/c_5]">
          <Link href="/about" className="link">
            About Kamuchi Engineering
          </Link>
        </p>
        <div className="prose gap-12 md:columns-2 lg:[grid-column:c_5/main-end]">
          <p className="mb-5 break-inside-avoid">
            We work for domestic, commercial and industrial clients, in both the private and public sectors.
          </p>
          {highlights.map((h) => (
            <p key={h.title} className="mb-5 break-inside-avoid">
              <strong className="font-sans text-[0.97em] font-semibold text-ink">{h.title}</strong> {h.text}
            </p>
          ))}
        </div>
      </section>

      <section className="sheet bg-concrete pt-16 pb-20 lg:grid-rows-[auto_1fr] lg:py-0">
        <div className="pb-9 lg:row-start-1 lg:pt-24 lg:pb-12 lg:[grid-column:main-start/c_8]">
          <h2 className="t-2">What we do</h2>
        </div>
        <ServiceIndex services={serviceCards} />
      </section>

      <section className="on-dark sheet bg-red text-white">
        <div className="bleed relative h-[30rem] lg:h-auto lg:min-h-[54rem] lg:row-span-2 lg:[grid-column:full-start/c_7]">
          <Image
            src={conveyorSlime}
            alt="Conveyor legs and frames coated in slime above a wet red factory floor"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="reveal object-cover object-[50%_58%]"
          />
        </div>
        <div className="pt-14 lg:pt-28 lg:[grid-column:c_7/main-end] lg:pl-10">
          <h2 className="t-1">A clean machine shows you what is about to fail</h2>
          <p className="prose-lead mt-8">
            Slime on the legs. Soot on the motor. Kamuchi was formed to take contamination like this off
            machinery, and most machines are cleaned while production keeps running.
          </p>
          <p className="prose mt-5">
            Then the worn parts show. We make the minor repairs ourselves and give your engineering department
            a list of everything else that needs scheduling.
          </p>
          <Link href="/industrial-cleaning" className="btn btn-light mt-9">
            See how the process works
          </Link>
        </div>
        <figure className="mt-14 -mb-14 w-[64%] self-end justify-self-end lg:mt-16 lg:-mb-24 lg:w-full lg:[grid-column:c_10/main-end]">
          <Image
            src={conveyorTechnician}
            alt="Kamuchi technician in blue overalls cleaning a bottle conveyor"
            sizes="(min-width: 1024px) 24vw, 60vw"
            className="aspect-[4/5] w-full object-cover"
          />
        </figure>
      </section>

      <section className="sheet pt-32 pb-24 lg:pt-48 lg:pb-36">
        <p className="lg:sticky lg:top-36 lg:self-start lg:[grid-column:c_1/c_7]">
          <span className="-ml-[0.05em] block text-[clamp(11rem,29vw,27rem)] leading-[0.74] font-semibold tracking-[-0.05em] text-blue [font-stretch:80%]">
            24
          </span>{" "}
          <span className="t-2 mt-9 block max-w-md font-semibold text-ink [font-stretch:90%]">
            hour service, with a guaranteed response time
          </span>
        </p>
        <div className="mt-16 lg:mt-0 lg:[grid-column:c_8/main-end]">
          <h2 className="t-2">Why choose Kamuchi?</h2>
          <dl className="mt-7">
            {benefits.slice(0, -1).map((b) => (
              <div key={b.title} className="border-t border-line py-4">
                <dt className="font-semibold text-ink">{b.title}</dt>
                <dd className="prose mt-0.5">{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-dark bg-navy pt-16 text-white lg:pt-24">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-5 pb-10 lg:pb-14">
          <h2 className="t-2 max-w-3xl">From bottling halls to hospital wards</h2>
          <Link href="/industries" className="link-light">
            Industries we serve
          </Link>
        </div>
        <IndustryStrip />
      </section>

      <section className="sheet gap-y-8 py-24 lg:py-36">
        <h2 className="t-3 lg:[grid-column:c_1/c_4]">Company references</h2>
        <ReferenceWall className="lg:[grid-column:c_4/main-end]" />
      </section>

      <section className="sheet items-end gap-y-6 pb-24 lg:pb-40">
        <figure className="lg:[grid-column:full-start/c_5]">
          <Image
            src={motorSoot}
            alt="Drive motor covered in thick black soot"
            sizes="(min-width: 1024px) 36vw, 92vw"
            className="reveal aspect-[4/5] w-full object-cover"
          />
          <figcaption className="note mt-3 lg:pl-[clamp(1.25rem,4.4vw,4rem)]">Soot on a drive motor</figcaption>
        </figure>
        <figure className="ml-[22%] lg:mb-40 lg:ml-0 lg:[grid-column:c_5/c_8]">
          <Image
            src={conveyorFrame}
            alt="Conveyor frame standing on a red factory floor"
            sizes="(min-width: 1024px) 24vw, 72vw"
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="note mt-3">Conveyor steelwork at line 2</figcaption>
        </figure>
        <div className="lg:[grid-column:c_9/main-end]">
          <h2 className="t-2">Straight from the plant floor</h2>
          <p className="prose mt-5">
            The colour photographs on this site come from the Kamuchi company profile. The black and white ones
            illustrate the type of work.
          </p>
          <Link href="/projects" className="link mt-5 inline-block">
            See the project gallery
          </Link>
          <Image
            src={bottleWasher}
            alt="Blue hose laid out beside a bottle washer during cleaning"
            sizes="(min-width: 1024px) 32vw, 92vw"
            className="reveal mt-12 aspect-[4/3] w-full object-cover object-[50%_80%]"
          />
          <p className="note mt-3">Bottle washer cleaning in progress</p>
        </div>
      </section>

      <Closing />
    </>
  );
}
