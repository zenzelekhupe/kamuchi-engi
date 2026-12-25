import { BadgeCheck, Coins, Handshake, HardHat, Leaf, Store, Target, Users } from "lucide-react";
import Link from "next/link";
import { Closing, VisionCard } from "@/components/sections";
import { ArrowLink, CheckList, IconTile, OffsetPhoto, PageHero, SectionHeading } from "@/components/ui";
import { mission, values } from "@/content/company";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import conveyorScrub from "@/images/site/conveyor-scrub.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/about",
  "About Us",
  "Who Kamuchi Engineering is, how the company started, and the vision, mission, values and commitments behind its work in South Africa and Zambia.",
);

const strategy = [
  { title: "Cost-effective solutions", icon: Coins, text: "We shape each solution around what the client needs and what it will cost to run." },
  { title: "Joint ventures", icon: Handshake, text: "On major projects we join forces with established companies in the construction industry." },
  { title: "Specialist skills when needed", icon: Users, text: "Where a job calls for skills we do not have in-house, we bring in specialists so the quality holds." },
  { title: "Support for small business", icon: Store, text: "We buy goods and services from small businesses wherever we can." },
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
    icon: BadgeCheck,
    text: "We commit to excellent, individually tailored work, honest business and a 24-hour service with a guaranteed response time.",
    href: "/health-safety#quality",
  },
  {
    title: "Environmental responsibility",
    icon: Leaf,
    text: "We work to meet statutory requirements, prevent pollution and solve our own environmental and conservation problems.",
    href: "/health-safety#environment",
  },
  {
    title: "Health and safety commitment",
    icon: HardHat,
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
      />

      <section className="wrap grid items-center gap-x-16 gap-y-14 py-20 sm:py-24 lg:grid-cols-2">
        <OffsetPhoto
          src={cleaningInPlace}
          alt="Kamuchi technician in a hard hat cleaning between machines"
          position="50% 28%"
        />
        <div>
          <SectionHeading left eyebrow="How we started" title="Most failures start with maintenance nobody had time for" />
          <div className="lead mt-5 grid gap-4">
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
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/industrial-cleaning" className="btn btn-red">
              Our cleaning process
            </Link>
            <Link href="/services" className="btn btn-outline">
              Our services
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-sky-soft py-20 sm:py-24">
        <div className="wrap grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <VisionCard />
          <div className="card p-8 sm:p-10">
            <IconTile icon={Target} />
            <h2 className="t-2 mt-5 mb-5">Our mission</h2>
            <CheckList items={mission} />
          </div>
        </div>
      </section>

      <section className="wrap py-20 sm:py-24">
        <SectionHeading eyebrow="Our values" title="What we value" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="card p-7">
              <IconTile icon={v.icon} tone="pale" />
              <h3 className="t-3 mt-5">{v.title}</h3>
              <p className="note mt-2">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark bg-navy-900 py-20 sm:py-24">
        <div className="wrap">
          <SectionHeading eyebrow="Business strategy" title="How we do business" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {strategy.map((s) => (
              <li key={s.title} className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10">
                <IconTile icon={s.icon} />
                <h3 className="t-3 mt-6">{s.title}</h3>
                <p className="note mt-2">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap grid items-center gap-x-16 gap-y-14 py-20 sm:py-24 lg:grid-cols-2">
        <div>
          <SectionHeading left eyebrow="In our communities" title="Local jobs, skills and communities" />
          <CheckList items={community} className="mt-7" />
        </div>
        <OffsetPhoto
          src={conveyorScrub}
          alt="Kamuchi team members scrubbing conveyor supports over a bucket of water"
          panel="red"
          position="50% 35%"
        />
      </section>

      <section className="bg-sky-soft py-20 sm:py-24">
        <div className="wrap">
          <SectionHeading eyebrow="Our commitments" title="What we commit to" />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {commitments.map((c) => (
              <li key={c.title} className="card flex flex-col items-start p-7 sm:p-8">
                <IconTile icon={c.icon} />
                <h3 className="t-3 mt-5">{c.title}</h3>
                <p className="mt-2 mb-6">{c.text}</p>
                <div className="mt-auto">
                  <ArrowLink href={c.href}>
                    Read more<span className="sr-only"> about our {c.title.toLowerCase()}</span>
                  </ArrowLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing title="Which machine should we look at first?" text="Tell us about your building, plant or line, and which country it is in." />
    </>
  );
}
