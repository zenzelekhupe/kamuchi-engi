import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { mission, values, vision } from "@/content/company";
import plant from "@/images/general/industrial-plants.jpg";
import conveyorScrub from "@/images/site/conveyor-scrub.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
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
    link: "Our quality commitment",
  },
  {
    title: "Environmental responsibility",
    text: "We work to meet statutory requirements, prevent pollution and solve our own environmental and conservation problems.",
    href: "/health-safety#environment",
    link: "Our environmental commitment",
  },
  {
    title: "Health and safety commitment",
    text: "We run our operations to protect employees, clients and everyone else affected by our daily work.",
    href: "/health-safety#health-and-safety",
    link: "Our safety commitment",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Kamuchi Engineering" image={plant} alt="Pipework and valves in a processing plant">
        <p>
          An engineering services company with offices in Johannesburg and Lusaka, working for domestic,
          commercial and industrial clients in the private and public sectors.
        </p>
      </PageHero>

      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="h-section">Who we are</h2>
          <p className="lead mt-6">
            Kamuchi Engineering Pty Limited was founded to contribute positively to the nation: to give clients
            top-class service, and to take its social and environmental responsibilities seriously.
          </p>
          <p className="mt-4">
            Our team is made up of highly qualified and experienced people, backed by complementary skills in
            management. That lets us act as a one-stop engineering partner at an affordable cost, so our
            clients can concentrate on their own business.
          </p>

          <h2 className="h-section mt-14">Our background</h2>
          <p className="mt-6">
            Kamuchi began with a simple observation about production plants. Most equipment failures come from
            a lack of effective maintenance, because the people responsible for it are already overwhelmed.
          </p>
          <p className="mt-4">
            Cleaning is the first form of maintenance. It exposes potential failures before they stop a line.
            So the company was formed to remove microbial, chemical and physical contamination from machinery,
            and to help other companies get a longer life from their equipment.
          </p>
          <p className="mt-4">
            Alongside that work we offer a full range of air conditioning and refrigeration services for office
            blocks, hotels, hospitals, homes and industrial plants.
          </p>
          <Link href="/industrial-cleaning" className="link mt-6 inline-block">
            Read about our cleaning and maintenance process
          </Link>
        </div>
        <div className="grid content-start gap-4">
          <Image
            src={cleaningInPlace}
            alt="Kamuchi technician in blue overalls and a hard hat working between machines"
            sizes="(min-width: 1024px) 460px, 92vw"
            className="cut aspect-[4/5] w-full max-w-[28rem] object-cover object-top"
          />
          <p className="text-[0.97rem]">Kamuchi technician cleaning in place on the plant floor.</p>
        </div>
      </section>

      <section className="on-dark bg-blue text-white">
        <div className="wrap grid gap-14 py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:py-24">
          <div>
            <h2 className="text-[1.4rem]">Our vision</h2>
            <p className="mt-5 text-[clamp(1.4rem,1.1rem+1.2vw,2.1rem)] leading-[1.32] font-semibold text-balance">
              {vision}
            </p>
          </div>
          <div>
            <h2 className="text-[1.4rem]">Our mission</h2>
            <ul className="mt-3">
              {mission.map((m) => (
                <li key={m} className="border-b border-white/30 py-4 last:border-0">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="h-section">Our values</h2>
        <dl className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border-t border-line py-6">
              <dt className="h-sub font-bold text-ink">{v.title}</dt>
              <dd className="mt-2">{v.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-section">Our business strategy</h2>
            <dl className="mt-8 grid gap-6">
              {strategy.map((s) => (
                <div key={s.title}>
                  <dt className="h-sub font-bold text-ink">{s.title}</dt>
                  <dd className="mt-1">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="h-section">Local jobs, skills and communities</h2>
            <ul className="ticks mt-8 grid gap-4">
              {community.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <Image
              src={conveyorScrub}
              alt="Kamuchi team members scrubbing conveyor supports"
              sizes="(min-width: 1024px) 420px, 92vw"
              className="cut mt-10 aspect-[4/3] w-full max-w-[26rem] object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="h-section">What we commit to</h2>
        <div className="mt-8 grid gap-x-12 lg:grid-cols-3">
          {commitments.map((c) => (
            <div key={c.title} className="border-t-4 border-blue py-6">
              <h3 className="h-sub">{c.title}</h3>
              <p className="mt-2">{c.text}</p>
              <Link href={c.href} className="link mt-3 inline-block">
                {c.link}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
