import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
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

type Plate = { src: StaticImageData; alt: string; text: string; position?: string };

const found: Plate[] = [
  { src: caseWasher, alt: "Case washer with heavy dirt streaks down its panels", text: "A heavily contaminated case washer that was not working", position: "50% 62%" },
  { src: motorSoot, alt: "Drive motor covered in thick black soot", text: "Soot on a motor, which can cause overheating and failure" },
  { src: conveyorSlime, alt: "Conveyor legs coated in slime above a wet red floor", text: "Slime on conveyor legs and frames", position: "50% 60%" },
];

const working: Plate[] = [
  { src: conveyorScrub, alt: "Team scrubbing conveyor legs over a bucket of water", text: "Conveyor legs and supports being scrubbed" },
  { src: conveyorTechnician, alt: "Technician in blue overalls cleaning a conveyor frame", text: "Bottle conveyor cleaning and maintenance at line 2" },
  { src: bottleWasher, alt: "Hose laid out beside a bottle washer during cleaning", text: "Bottle washer cleaning in progress" },
];

const benefits = [
  { title: "Improved equipment lifespan", text: "Clean, maintained machines avoid the damage that neglect causes." },
  { title: "Reduced production interruptions", text: "Probable causes of stoppages are found and dealt with in time." },
  { title: "Better plant hygiene", text: "Scheduled cleaning keeps dust and moisture from settling on equipment." },
  { title: "Fewer unnecessary spare parts", text: "Without the dirt paste that grinds moving parts, components last longer." },
  { title: "Improved maintenance planning", text: "Your engineers work from a clear list instead of reacting to breakdowns." },
  { title: "Better operational efficiency", text: "Production teams produce while we look after the machines." },
];

function Plates({ plates }: { plates: Plate[] }) {
  return (
    <div className="grid gap-x-7 gap-y-10 sm:grid-cols-3">
      {plates.map((plate) => (
        <figure key={plate.text}>
          <Image
            src={plate.src}
            alt={plate.alt}
            sizes="(min-width: 640px) 31vw, 92vw"
            className="reveal aspect-[4/5] w-full object-cover"
            style={{ objectPosition: plate.position }}
          />
          <figcaption className="note mt-4 border-t border-line pt-3">{plate.text}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function IndustrialCleaningPage() {
  return (
    <>
      <PageHero
        eyebrow="Industrial cleaning"
        title="Industrial cleaning and maintenance"
        intro="We take microbial, chemical and physical contamination off machinery, and find the failures hiding underneath it."
        image={conveyorSlime}
        position="50% 58%"
      >
        <Link href="/request-a-quote?service=Industrial%20cleaning" className="btn btn-light">
          Request a quotation
        </Link>
      </PageHero>

      <section className="wrap grid gap-x-20 gap-y-14 py-24 lg:grid-cols-12 lg:items-center lg:py-36">
        <div className="rise lg:col-span-7">
          <p className="eyebrow mb-6">The principle</p>
          <h2 className="t-1">People take a bath every day. Why should a production machine go without?</h2>
          <div className="lead mt-9 grid max-w-2xl gap-5">
            <p>
              That question is the principle Kamuchi was built on. Dirt left on moving parts turns into a paste
              that speeds up wear. On parts that stand still, it holds moisture and starts corrosion.
            </p>
            <p>
              Plants that run around the clock often assume there is no time to clean. Our safety officers and
              experienced machine specialists work on the floor together, so most machines can be cleaned while
              production is running, with care for both the product and the people around it.
            </p>
          </div>
        </div>
        <Image
          src={cleaningInPlace}
          alt="Kamuchi technician in a hard hat cleaning between machines"
          sizes="(min-width: 1024px) 38vw, 92vw"
          className="reveal aspect-[4/5] w-full object-cover object-[50%_20%] lg:col-span-5"
        />
      </section>

      <section className="bg-ivory">
        <div className="wrap grid gap-24 py-24 lg:gap-32 lg:py-36">
          <div>
            <SectionHead eyebrow="Before" title="What we find" />
            <Plates plates={found} />
          </div>
          <div>
            <SectionHead eyebrow="In progress" title="Our team at work" />
            <Plates plates={working} />
          </div>
        </div>
      </section>

      <section className="on-dark bg-night">
        <div className="wrap py-24 lg:py-36">
          <SectionHead eyebrow="The process" title="Seven steps, in this order" />
          <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {cleaningSteps.map((step, i) => (
              <li key={step.title} className="bg-night p-8 lg:p-10">
                <span aria-hidden="true" className="block font-serif text-6xl leading-none text-accent lining-nums">
                  {i + 1}
                </span>
                <h3 className="t-3 mt-7">{step.title}</h3>
                <p className="note mt-3">{step.text}</p>
              </li>
            ))}
            <li className="flex items-end bg-red p-8 lg:p-10">
              <Link href="/request-a-quote?service=Industrial%20cleaning" className="link text-white!">
                Start with an inspection
              </Link>
            </li>
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-x-20 gap-y-12 py-24 lg:grid-cols-12 lg:py-36">
        <div className="rise lg:col-span-4">
          <p className="eyebrow mb-6">The result</p>
          <h2 className="t-2">What your plant gains</h2>
        </div>
        <dl className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
          {benefits.map((b) => (
            <div key={b.title} className="border-t border-line py-7">
              <dt className="t-3 text-ink">{b.title}</dt>
              <dd className="mt-2">{b.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Closing
        title="Find out what is hiding under the dirt on your line"
        text="Describe the equipment and how it runs. We will talk through how to clean and inspect it around your production."
      />
    </>
  );
}
