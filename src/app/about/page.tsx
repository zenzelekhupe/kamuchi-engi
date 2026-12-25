import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import { mission, values, vision } from "@/content/company";
import hero from "@/images/general/packaging.jpg";
import bottling from "@/images/general/bottling.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import conveyorScrub from "@/images/site/conveyor-scrub.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/about",
  "About Us",
  "Who Kamuchi Engineering is, how the company started, and the vision, mission, values and commitments behind its work in South Africa and Zambia.",
);

const strategy = [
  { title: "Cost-effective solutions", text: "We shape each solution around what the client needs and what it will cost to run." },
  { title: "Joint ventures", text: "On major projects we join forces with established companies in the construction industry." },
  { title: "Specialist skills when needed", text: "Where a job calls for skills we do not have in-house, we bring in specialists so the quality holds." },
  { title: "Support for small business", text: "We buy goods and services from small businesses wherever we can." },
];

const community = [
  "We employ local labour from the communities where we work.",
  "We give technical and college students in-service training in our company.",
  "We recruit from historically disadvantaged communities, and include people with disabilities in our management structure.",
  "We contribute a percentage of our profits to community programmes, including the fight against HIV/AIDS.",
];

const commitments = [
  {
    title: "Quality commitment",
    text: "We commit to excellent, individually tailored work, honest business and a 24-hour service with a guaranteed response time.",
    href: "/health-safety#quality",
  },
  {
    title: "Environmental responsibility",
    text: "We work to meet statutory requirements, prevent pollution and solve our own environmental and conservation problems.",
    href: "/health-safety#environment",
  },
  {
    title: "Health and safety commitment",
    text: "We run our operations to protect employees, clients and everyone else affected by our daily work.",
    href: "/health-safety#health-and-safety",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About Kamuchi Engineering"
        intro="Kamuchi Engineering Pty Limited was founded to contribute positively to the nation: to give clients top-class service, and to take its social and environmental responsibilities seriously."
        image={hero}
        position="50% 40%"
      />

      <section className="wrap grid gap-x-16 gap-y-10 py-24 lg:grid-cols-12 lg:py-36">
        <div className="rise lg:col-span-6">
          <p className="eyebrow mb-6">How we started</p>
          <h2 className="t-1">Most failures start with maintenance nobody had time for</h2>
        </div>
        <div className="lead rise grid gap-5 lg:col-span-6 lg:pt-12">
          <p>
            Kamuchi began with an observation about production plants. Most equipment failures come from a lack
            of effective maintenance, because the people responsible for it are already overwhelmed.
          </p>
          <p>
            Cleaning is the first form of maintenance. It exposes potential failures before they stop a line. So
            the company was formed to remove microbial, chemical and physical contamination from machinery, and to
            help other companies get a longer life from their equipment.
          </p>
          <p>
            Alongside that work we offer a full range of air conditioning and refrigeration services for office
            blocks, hotels, hospitals, homes and industrial plants. Our people are highly qualified and
            experienced, with complementary skills in management, so clients can bring us the whole job at an
            affordable cost and get on with their own business.
          </p>
          <p className="mt-3">
            <Link href="/industrial-cleaning" className="link">
              Our cleaning process
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="wrap grid gap-x-20 gap-y-16 py-24 lg:grid-cols-12 lg:items-center lg:py-36">
          <div className="relative mr-6 mb-14 lg:col-span-5 lg:mr-10">
            <Image
              src={bottling}
              alt="Bottles standing under a filling machine"
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="reveal aspect-[4/5] w-full object-cover"
            />
            <Image
              src={conveyorScrub}
              alt="Kamuchi team members scrubbing conveyor supports over a bucket of water"
              sizes="(min-width: 1024px) 20vw, 50vw"
              className="absolute -right-6 -bottom-14 aspect-square w-1/2 border-8 border-ivory object-cover object-[50%_35%] lg:-right-10"
            />
          </div>
          <div className="rise lg:col-span-7">
            <h2 className="eyebrow mb-6 font-semibold">Our vision</h2>
            <p className="font-serif text-[clamp(1.9rem,1.4rem+2vw,3.1rem)] leading-[1.14] text-ink italic">{vision}</p>
            <h2 className="eyebrow mt-14 mb-5 font-semibold">Our mission</h2>
            <ul className="border-t border-line">
              {mission.map((m) => (
                <li key={m} className="lead border-b border-line py-4 text-ink">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-dark bg-night">
        <div className="wrap py-24 lg:py-36">
          <SectionHead eyebrow="Our values" title="What we value" />
          <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="group bg-night p-8 transition-colors duration-700 hover:bg-[#25262b] lg:p-10">
                <dt className="t-3 text-ink">{v.title}</dt>
                <dd className="mt-4">{v.text}</dd>
                <span aria-hidden="true" className="mt-8 block h-px w-10 bg-accent transition-[width] duration-700 group-hover:w-24" />
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid gap-x-20 gap-y-14 py-24 lg:grid-cols-12 lg:py-36">
        <div className="rise lg:col-span-5">
          <p className="eyebrow mb-6">Business strategy</p>
          <h2 className="t-2">How we do business</h2>
        </div>
        <dl className="lg:col-span-7">
          {strategy.map((s) => (
            <div key={s.title} className="rise grid gap-x-10 gap-y-2 border-t border-line py-7 last:border-b sm:grid-cols-2 sm:items-baseline">
              <dt className="t-3 text-ink">{s.title}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid bg-ivory lg:grid-cols-2">
        <div className="relative min-h-[26rem]">
          <Image
            src={cleaningInPlace}
            alt="Kamuchi technician in a hard hat cleaning between machines"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_30%]"
          />
        </div>
        <div className="rise px-[var(--gutter)] py-20 lg:py-32 lg:pl-20">
          <p className="eyebrow mb-6">In our communities</p>
          <h2 className="t-2 max-w-lg">Local jobs, skills and communities</h2>
          <ul className="mt-9 max-w-xl">
            {community.map((c) => (
              <li key={c} className="border-t border-line py-5">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-24 lg:py-36">
        <h2 className="eyebrow mb-10 font-semibold">What we commit to</h2>
        <ul className="grid gap-px bg-line lg:grid-cols-3">
          {commitments.map((c) => (
            <li key={c.title} className="bg-white">
              <Link href={c.href} className="group flex h-full flex-col py-8 transition-colors duration-500 hover:bg-ivory lg:p-10">
                <h3 className="t-3">{c.title}</h3>
                <p className="mt-4 mb-8">{c.text}</p>
                <span className="label mt-auto text-accent!">Read more</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Closing title="Which machine should we look at first?" text="Tell us about your building, plant or line, and which country it is in." />
    </>
  );
}
