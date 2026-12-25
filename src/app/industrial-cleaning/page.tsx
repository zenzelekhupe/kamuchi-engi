import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { cleaningSteps } from "@/content/company";
import bottleWasher from "@/images/site/bottle-washer.jpg";
import caseWasher from "@/images/site/case-washer.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import conveyorScrub from "@/images/site/conveyor-scrub.jpg";
import conveyorSlime from "@/images/site/conveyor-slime.jpg";
import conveyorTechnician from "@/images/site/conveyor-technician.jpg";
import motorSoot from "@/images/site/motor-soot.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/industrial-cleaning",
  "Industrial Cleaning and Maintenance",
  "How Kamuchi removes microbial, chemical and physical contamination from production machinery, and finds potential failures while the line runs.",
);

const before = [
  { src: conveyorSlime, alt: "Conveyor legs coated in slime above a wet red floor", text: "Slime on conveyor legs and frames", pos: "50% 60%" },
  { src: motorSoot, alt: "Drive motor covered in thick black soot", text: "Soot on motors, which can cause overheating and failure", pos: "center" },
  { src: caseWasher, alt: "Case washer with heavy dirt streaks down its panels", text: "A heavily contaminated case washer that was not working", pos: "50% 60%" },
];

const during = [
  { src: conveyorScrub, alt: "Team scrubbing conveyor legs over a bucket of water", text: "Conveyor legs and supports being scrubbed", pos: "center" },
  { src: conveyorTechnician, alt: "Technician in blue overalls cleaning a conveyor frame", text: "Bottle conveyor cleaning and maintenance at line 2", pos: "center" },
  { src: bottleWasher, alt: "Hose laid out beside a bottle washer during cleaning", text: "Bottle washer cleaning in progress", pos: "center" },
];

const benefits = [
  { title: "Improved equipment lifespan", text: "Clean, maintained machines avoid the damage that neglect causes." },
  { title: "Reduced production interruptions", text: "Probable causes of stoppages are found and dealt with in time." },
  { title: "Better plant hygiene", text: "Scheduled cleaning keeps dust and moisture from settling on equipment." },
  { title: "Fewer unnecessary spare parts", text: "Without the dirt paste that grinds moving parts, components last longer." },
  { title: "Improved maintenance planning", text: "Your engineers work from a clear list instead of reacting to breakdowns." },
  { title: "Better operational efficiency", text: "Production teams produce while we look after the machines." },
];

export default function IndustrialCleaningPage() {
  return (
    <>
      <PageHero
        title="Industrial cleaning and maintenance"
        image={cleaningInPlace}
        alt="Kamuchi technician in a hard hat cleaning between machines"
        position="50% 30%"
      >
        <p>
          We eliminate microbial, chemical and physical contamination from machinery, and find the failures
          hiding underneath it.
        </p>
        <Link href="/request-a-quote" className="btn btn-light mt-7">
          Request a Quotation
        </Link>
      </PageHero>

      <section className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <h2 className="h-section">
          People take a bath every day. Why should a production machine go without?
        </h2>
        <div>
          <p className="lead">
            That question is the principle Kamuchi was built on. Dirt left on moving parts turns into a paste
            that speeds up wear. On parts that stand still, it holds moisture and starts corrosion.
          </p>
          <p className="mt-4">
            Plants that run around the clock often assume there is no time to clean. Our safety officers and
            experienced machine specialists work on the floor together, so most machines can be cleaned while
            production is running, with care for both the product and the people around it.
          </p>
        </div>
      </section>

      <section className="on-dark bg-ink py-20 text-[#d3d8df] lg:py-28">
        <div className="wrap">
          <h2 className="h-section max-w-2xl">From the plant floor</h2>
          <div className="mt-10 grid gap-14 lg:gap-16">
            {[
              { title: "Before: the condition we find", items: before, bar: "border-red" },
              { title: "In progress: our team at work", items: during, bar: "border-blue" },
            ].map((group) => (
              <div key={group.title}>
                <h3 className={`border-l-[6px] pl-4 text-[1.35rem] ${group.bar}`}>{group.title}</h3>
                <ul className="mt-6 grid gap-6 sm:grid-cols-3">
                  {group.items.map((item) => (
                    <li key={item.text}>
                      <figure>
                        <Image
                          src={item.src}
                          alt={item.alt}
                          sizes="(min-width: 1024px) 400px, (min-width: 640px) 31vw, 92vw"
                          className="cut cut-sm aspect-[4/5] w-full object-cover"
                          style={{ objectPosition: item.pos }}
                        />
                        <figcaption className="mt-3 leading-snug">{item.text}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="h-section">How the process works</h2>
        <ol className="mt-10 border-t border-line">
          {cleaningSteps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[3.25rem_1fr] items-baseline gap-x-4 border-b border-line py-6 lg:grid-cols-[5rem_16rem_1fr] lg:gap-x-8"
            >
              <span aria-hidden="true" className="text-[2.1rem] leading-none font-bold text-blue [font-stretch:112%]">
                {i + 1}
              </span>
              <h3 className="text-[1.4rem] leading-tight">{step.title}</h3>
              <p className="col-start-2 mt-1.5 lg:col-start-3 lg:mt-0">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-blue-tint py-20 lg:py-24">
        <div className="wrap">
          <h2 className="h-section">What your plant gains</h2>
          <dl className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="border-t border-blue/30 py-6">
                <dt className="h-sub font-bold text-ink">{b.title}</dt>
                <dd className="mt-2">{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand
        title="Find out what is hiding under the dirt on your line"
        text="Describe the equipment and how it runs. We will talk through how to clean and inspect it around your production."
      />
    </>
  );
}
