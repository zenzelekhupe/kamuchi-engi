import { CircleCheck, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { OfficeCard } from "@/components/office-card";
import { CleaningSteps, Closing, NotSureCard, References, ServiceCard, VisionCard } from "@/components/sections";
import { ArrowLink, IconTile, OffsetPhoto, SectionHeading } from "@/components/ui";
import { benefits, industries } from "@/content/company";
import { serviceCards, serviceOptions } from "@/content/services";
import { officeList } from "@/content/site";
import heroImage from "@/images/general/packaging.jpg";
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

const plantFloor = [
  { src: conveyorSlime, title: "What we find", alt: "Conveyor legs and frames coated in slime above a wet red floor", position: "50% 62%" },
  { src: cleaningInPlace, title: "Cleaning in place", alt: "Kamuchi technician in a hard hat and blue overalls cleaning between machines", position: "50% 30%" },
  { src: conveyorScrub, title: "Conveyor legs being scrubbed", alt: "Kamuchi team members scrubbing conveyor supports over a bucket of water", position: "50% 35%" },
  { src: bottleWasher, title: "Bottle washer cleaning", alt: "Blue hose laid out beside a bottle washer during cleaning", position: "50% 60%" },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-[radial-gradient(34rem_circle_at_0%_20%,var(--color-navy-100),transparent),linear-gradient(to_bottom,var(--color-sky-soft),#fff)]">
        <div className="wrap grid items-center gap-x-14 gap-y-14 pt-12 pb-16 sm:pt-20 lg:grid-cols-[1.08fr_1fr] lg:py-24">
          <div className="fade-up">
            <p className="eyebrow mb-4">Engineering and industrial maintenance</p>
            <h1 className="t-hero text-[clamp(1.6rem,7.3vw,2.6rem)]! lg:text-[clamp(2.4rem,3.45vw,3.1rem)]!">
              <span className="block">Engineering excellence.</span>{" "}
              <span className="block">Industrial reliability.</span>{" "}
              <span className="block">Sustainable performance.</span>
            </h1>
            <p className="lead mt-5 max-w-xl">
              Kamuchi Engineering delivers integrated engineering, industrial maintenance, refrigeration and
              packaging solutions that improve operational efficiency, extend equipment life and keep businesses
              running.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request-a-quote" className="btn btn-red">
                Request a quotation
              </Link>
              <Link href="/services" className="btn btn-outline">
                Explore our services
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.93rem] font-medium text-ink">
              {["Johannesburg and Lusaka", "Public and private sector", "Qualified engineers"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CircleCheck size={18} className="text-red" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="pb-6">
            <OffsetPhoto src={heroImage} alt="Bottles being filled on a rotary filling machine" panel="red" position="60% 50%" preload>
              <div className="card absolute right-4 -bottom-6 left-4 flex items-center gap-4 p-4 shadow-card-hover sm:right-auto sm:-left-6 sm:max-w-xs">
                <IconTile icon={Clock} tone="navy" />
                <p className="text-[0.93rem] leading-snug font-semibold text-ink">
                  24-hour service with a guaranteed response time
                </p>
              </div>
            </OffsetPhoto>
          </div>
        </div>
      </section>

      <section className="wrap py-20 sm:py-24">
        <SectionHeading
          eyebrow="What we do"
          title="From the chiller on the roof to the roller on the line"
          text="We keep buildings cool and production lines clean, and we make and supply the parts that keep them moving."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((card) => (
            <ServiceCard key={card.title} card={card} />
          ))}
          <div className="lg:col-span-3">
            <NotSureCard wide />
          </div>
        </div>
      </section>

      <section className="wrap grid items-start gap-x-14 gap-y-12 pb-20 sm:pb-24 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-38">
          <SectionHeading
            left
            eyebrow="Why choose Kamuchi"
            title="What a maintained plant gives back"
            text="Most equipment failures come from a lack of effective maintenance, because the people responsible for it are already overwhelmed. That is the work we take off their hands."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/about" className="btn btn-red">
              About us
            </Link>
            <Link href="/health-safety" className="btn btn-outline">
              Health &amp; safety
            </Link>
          </div>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {benefits.map((b) => (
            <li key={b.title} className="rounded-2xl border border-line bg-sky-soft/70 p-5 max-sm:flex max-sm:gap-4 sm:p-6">
              <IconTile icon={b.icon} tone="white" />
              <div>
                <h3 className="leading-snug sm:mt-4">{b.title}</h3>
                <p className="note mt-1.5">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark bg-navy-900 py-20 sm:py-24">
        <div className="wrap">
          <SectionHeading
            eyebrow="How we work"
            title="Cleaning is the first form of maintenance"
            text="Most machines can be cleaned while production keeps running. Seven steps take a line from dirty to dependable."
          />
          <div className="mt-12">
            <CleaningSteps />
          </div>
        </div>
      </section>

      <section className="wrap py-20 sm:py-24">
        <div className="on-dark grid items-center gap-x-14 gap-y-10 rounded-[2rem] bg-[radial-gradient(30rem_circle_at_100%_0%,rgb(209_26_31/0.35),transparent),linear-gradient(to_bottom_right,var(--color-navy-800),var(--color-navy-950))] p-6 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <p className="eyebrow mb-3">On the plant floor</p>
            <h2 className="t-hero text-[clamp(2rem,1.6rem+1.6vw,2.9rem)]!">A clean machine shows you what is about to fail.</h2>
            <p className="lead mt-5">
              With the dirt gone, the worn parts show. We make the minor repairs and give your engineering
              department a list of everything else that needs scheduling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/industrial-cleaning" className="btn btn-red">
                Industrial cleaning
              </Link>
              <Link href="/projects" className="btn btn-ghost">
                See the gallery
              </Link>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {plantFloor.map((photo) => (
              <li key={photo.title}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(min-width: 1024px) 17rem, 44vw"
                  className="aspect-square w-full rounded-2xl object-cover"
                  style={{ objectPosition: photo.position }}
                />
                <p className="note mt-2 leading-snug! font-semibold text-white">{photo.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sky-soft py-20 sm:py-24">
        <div className="wrap">
          <SectionHeading
            eyebrow="Industries"
            title="From bottling halls to hospital wards"
            text="We work for domestic, commercial and industrial clients, in both the private and public sectors."
          />
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {industries.map((industry) => (
              <li key={industry.id}>
                <Link href={`/industries#${industry.id}`} className="card card-link block h-full overflow-hidden">
                  <Image
                    src={industry.image}
                    alt=""
                    sizes="(min-width: 1024px) 19rem, 46vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <h3 className="p-4 leading-snug sm:p-5">{industry.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center">
            <ArrowLink href="/industries">How we work in each industry</ArrowLink>
          </p>
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 sm:py-24">
        <References />
        <VisionCard />
      </section>

      <section id="contact" className="bg-sky-soft py-20 sm:py-24">
        <div className="wrap">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us what is giving you trouble"
            text="Call or WhatsApp the office nearest to your site, or send the details here."
          />
          <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1fr_1.25fr]">
            <div className="grid gap-6">
              {officeList.map((office) => (
                <OfficeCard key={office.id} office={office} compact />
              ))}
            </div>
            <div className="card p-6 sm:p-9 lg:sticky lg:top-38">
              <h3 className="t-2 mb-6">Send us a message</h3>
              <EnquiryForm kind="contact" services={serviceOptions} />
            </div>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
