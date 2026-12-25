import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { mission, values, vision } from "@/content/company";
import plant from "@/images/general/industrial-plants.jpg";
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
      <section className="sheet pt-14 lg:pt-24">
        <h1 className="t-1 lg:[grid-column:c_1/c_7]">About Kamuchi Engineering</h1>
        <p className="prose-lead mt-7 text-ink lg:mt-1 lg:[grid-column:c_7/main-end]">
          Kamuchi Engineering Pty Limited was founded to contribute positively to the nation: to give clients
          top-class service, and to take its social and environmental responsibilities seriously.
        </p>
        <div className="bleed relative mt-12 h-[19rem] lg:mt-20 lg:h-[34rem]">
          <Image
            src={plant}
            alt="Pipework and valves in a processing plant"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="sheet pb-24 lg:pb-40">
        <figure className="relative -mt-16 w-3/5 lg:-mt-44 lg:w-auto lg:[grid-column:c_2/c_6]">
          <Image
            src={conveyorScrub}
            alt="Kamuchi team members scrubbing conveyor supports over a bucket of water"
            sizes="(min-width: 1024px) 32vw, 60vw"
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="note mt-3">The team washing down conveyor legs at line 2</figcaption>
        </figure>
        <div className="mt-12 lg:mt-24 lg:[grid-column:c_7/main-end]">
          <h2 className="t-2">Most failures start with maintenance nobody had time for</h2>
          <div className="prose mt-7 grid gap-5">
            <p>
              Kamuchi began with an observation about production plants. Most equipment failures come from a
              lack of effective maintenance, because the people responsible for it are already overwhelmed.
            </p>
            <p>
              Cleaning is the first form of maintenance. It exposes potential failures before they stop a line.
              So the company was formed to remove microbial, chemical and physical contamination from
              machinery, and to help other companies get a longer life from their equipment.
            </p>
            <p>
              Alongside that work we offer a full range of air conditioning and refrigeration services for
              office blocks, hotels, hospitals, homes and industrial plants. Our people are highly qualified and
              experienced, with complementary skills in management, so clients can bring us the whole job at an
              affordable cost and get on with their own business.
            </p>
          </div>
          <Link href="/industrial-cleaning" className="link mt-7 inline-block">
            Read about our cleaning and maintenance process
          </Link>
        </div>
      </section>

      <section className="on-dark sheet bg-blue py-20 text-white lg:py-32">
        <h2 className="t-3 lg:[grid-column:c_1/c_4]">Our vision</h2>
        <p className="mt-4 text-[clamp(1.75rem,1.1rem+2.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.022em] text-balance [font-stretch:90%] lg:mt-0 lg:[grid-column:c_4/main-end]">
          {vision}
        </p>
        <h2 className="t-3 mt-16 lg:mt-28 lg:[grid-column:c_1/c_4]">Our mission</h2>
        <ul className="prose-lead mt-4 grid gap-5 lg:mt-28 lg:[grid-column:c_4/c_10]">
          {mission.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>

      <section className="sheet py-24 lg:py-40">
        <h2 className="t-2 lg:sticky lg:top-36 lg:self-start lg:[grid-column:c_1/c_5]">What we value</h2>
        <dl className="mt-8 lg:mt-0 lg:[grid-column:c_5/main-end]">
          {values.map((v) => (
            <div
              key={v.title}
              className="grid gap-x-6 gap-y-1 border-t border-line py-5 last:border-b lg:grid-cols-2 lg:items-baseline lg:py-7"
            >
              <dt className="t-3 font-semibold text-ink [font-stretch:90%]">{v.title}</dt>
              <dd className="prose">{v.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="sheet bg-concrete">
        <div className="py-20 lg:py-28 lg:[grid-column:c_1/c_7]">
          <h2 className="t-2">How we do business</h2>
          <div className="prose mt-8 grid max-w-xl gap-6">
            {strategy.map((s) => (
              <p key={s.title}>
                <strong className="block font-sans font-semibold text-ink">{s.title}</strong>
                {s.text}
              </p>
            ))}
          </div>
        </div>
        <div className="on-dark mx-[calc(-1*clamp(1.25rem,4.4vw,4rem))] bg-navy px-[clamp(1.25rem,4.4vw,4rem)] py-20 text-[#d8dfe8] lg:mx-0 lg:py-28 lg:pr-[clamp(1.25rem,4.4vw,4rem)] lg:pl-14 lg:[grid-column:c_7/full-end]">
          <h2 className="t-2 max-w-md">Local jobs, skills and communities</h2>
          <ul className="prose mt-8 grid max-w-lg gap-5">
            {community.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-24 lg:py-36">
        <h2 className="sr-only">What we commit to</h2>
        <ul>
          {commitments.map((c) => (
            <li key={c.title} className="border-t border-line last:border-b">
              <Link href={c.href} className="group grid gap-x-6 gap-y-2 py-7 lg:grid-cols-12 lg:items-baseline lg:py-9">
                <h3 className="t-2 transition-colors group-hover:text-red lg:col-span-6">{c.title}</h3>
                <p className="prose lg:col-span-5 lg:col-start-8">{c.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Closing title="Which machine should we look at first?" text="Tell us about your building, plant or line, and which country it is in." />
    </>
  );
}
