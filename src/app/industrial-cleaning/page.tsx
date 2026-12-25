import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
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

type Plate = { src: StaticImageData; alt: string; text: string; className: string; ratio: string };

const found: Plate[] = [
  { src: caseWasher, alt: "Case washer with heavy dirt streaks down its panels", text: "A heavily contaminated case washer that was not working", className: "lg:[grid-column:full-start/c_6]", ratio: "aspect-[4/5] object-[50%_62%]" },
  { src: motorSoot, alt: "Drive motor covered in thick black soot", text: "Soot on a motor, which can cause overheating and failure", className: "ml-[25%] lg:ml-0 lg:mt-40 lg:[grid-column:c_6/c_9]", ratio: "aspect-[3/4]" },
  { src: conveyorSlime, alt: "Conveyor legs coated in slime above a wet red floor", text: "Slime on conveyor legs and frames", className: "mr-[25%] lg:mr-0 lg:[grid-column:c_9/main-end]", ratio: "aspect-[3/5] object-[50%_60%]" },
];

const working: Plate[] = [
  { src: conveyorScrub, alt: "Team scrubbing conveyor legs over a bucket of water", text: "Conveyor legs and supports being scrubbed", className: "mr-[25%] lg:mr-0 lg:row-start-1 lg:mt-56 lg:[grid-column:c_1/c_4]", ratio: "aspect-[3/4]" },
  { src: conveyorTechnician, alt: "Technician in blue overalls cleaning a conveyor frame", text: "Bottle conveyor cleaning and maintenance at line 2", className: "ml-[25%] lg:row-start-1 lg:ml-0 lg:[grid-column:c_4/c_8]", ratio: "aspect-[3/4]" },
  { src: bottleWasher, alt: "Hose laid out beside a bottle washer during cleaning", text: "Bottle washer cleaning in progress", className: "lg:row-start-1 lg:mt-24 lg:[grid-column:c_8/full-end]", ratio: "aspect-[5/6]" },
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
  return plates.map((plate) => (
    <figure key={plate.text} className={`mt-8 lg:mt-0 ${plate.className}`}>
      <Image
        src={plate.src}
        alt={plate.alt}
        sizes="(min-width: 1024px) 38vw, 92vw"
        className={`reveal w-full object-cover ${plate.ratio}`}
      />
      <figcaption className={`note mt-3 max-w-xs ${plate.className.includes("full-start") ? "lg:ml-[clamp(1.25rem,4.4vw,4rem)]" : ""}`}>
        {plate.text}
      </figcaption>
    </figure>
  ));
}

export default function IndustrialCleaningPage() {
  return (
    <>
      <section className="on-dark sheet bg-red text-white">
        <div className="pt-14 pb-12 lg:flex lg:min-h-[41rem] lg:flex-col lg:justify-between lg:py-24 lg:[grid-column:c_1/c_8]">
          <h1 className="t-1">Industrial cleaning and maintenance</h1>
          <div>
            <p className="prose-lead mt-8 max-w-xl">
              We take microbial, chemical and physical contamination off machinery, and find the failures hiding
              underneath it.
            </p>
            <Link href="/request-a-quote" className="btn btn-light mt-8">
              Request a quotation
            </Link>
          </div>
        </div>
        <div className="bleed relative h-[26rem] lg:h-auto lg:[grid-column:c_8/full-end]">
          <Image
            src={cleaningInPlace}
            alt="Kamuchi technician in a hard hat cleaning between machines"
            fill
            preload
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </div>
      </section>

      <section className="sheet py-24 lg:py-40">
        <h2 className="t-1 lg:[grid-column:c_1/c_9]">
          People take a bath every day. Why should a production machine go without?
        </h2>
        <div className="prose mt-10 grid gap-5 lg:mt-20 lg:[grid-column:c_6/c_12]">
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
      </section>

      <section className="sheet pb-24 lg:pb-32">
        <h2 className="t-2 lg:mb-14 lg:[grid-column:c_1/c_9]">Before: what we find</h2>
        <Plates plates={found} />
      </section>
      <section className="sheet pb-24 lg:pb-40">
        <h2 className="t-2 lg:row-start-1 lg:[grid-column:c_1/c_4]">In progress: our team at work</h2>
        <Plates plates={working} />
      </section>

      <section className="on-dark sheet bg-navy py-20 text-[#d8dfe8] lg:py-36">
        <h2 className="t-1 lg:sticky lg:top-36 lg:self-start lg:[grid-column:c_1/c_6]">Seven steps, in this order</h2>
        <ol className="mt-10 lg:mt-0 lg:[grid-column:c_6/main-end]">
          {cleaningSteps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[3.5rem_1fr] border-t border-white/25 py-6 last:border-b lg:grid-cols-[7rem_1fr] lg:py-8"
            >
              <span
                aria-hidden="true"
                className="text-[2.6rem] leading-[0.85] font-semibold text-white [font-stretch:80%] lg:text-[4.5rem]"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="t-3">{step.title}</h3>
                <p className="prose mt-1.5">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="sheet py-24 lg:py-36">
        <h2 className="t-2 lg:[grid-column:c_1/c_5]">What your plant gains</h2>
        <div className="prose mt-8 gap-12 md:columns-2 lg:mt-1 lg:[grid-column:c_5/main-end]">
          {benefits.map((b) => (
            <p key={b.title} className="mb-6 break-inside-avoid">
              <strong className="block font-sans font-semibold text-ink">{b.title}</strong>
              {b.text}
            </p>
          ))}
        </div>
      </section>

      <Closing
        title="Find out what is hiding under the dirt on your line"
        text="Describe the equipment and how it runs. We will talk through how to clean and inspect it around your production."
      />
    </>
  );
}
