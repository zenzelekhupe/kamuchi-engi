import { ClipboardList, Droplets, Gauge, Nut, TimerReset, Wrench } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { CleaningSteps, Closing } from "@/components/sections";
import { IconTile, OffsetPhoto, PageHero, SectionHeading } from "@/components/ui";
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
  { title: "Improved equipment lifespan", icon: Wrench, text: "Clean, maintained machines avoid the damage that neglect causes." },
  { title: "Reduced production interruptions", icon: TimerReset, text: "Probable causes of stoppages are found and dealt with in time." },
  { title: "Better plant hygiene", icon: Droplets, text: "Scheduled cleaning keeps dust and moisture from settling on equipment." },
  { title: "Fewer unnecessary spare parts", icon: Nut, text: "Without the dirt paste that grinds moving parts, components last longer." },
  { title: "Improved maintenance planning", icon: ClipboardList, text: "Your engineers work from a clear list instead of reacting to breakdowns." },
  { title: "Better operational efficiency", icon: Gauge, text: "Production teams produce while we look after the machines." },
];

function Plates({ plates }: { plates: Plate[] }) {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-3">
      {plates.map((plate) => (
        <figure key={plate.text} className="card overflow-hidden">
          <Image
            src={plate.src}
            alt={plate.alt}
            sizes="(min-width: 640px) 31vw, 92vw"
            className="aspect-[5/6] w-full object-cover"
            style={{ objectPosition: plate.position }}
          />
          <figcaption className="p-5 leading-snug font-semibold text-ink">{plate.text}</figcaption>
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
      >
        <Link href="/request-a-quote?service=Industrial%20cleaning" className="btn btn-red">
          Request a quotation
        </Link>
        <Link href="/projects" className="btn btn-outline">
          See the gallery
        </Link>
      </PageHero>

      <section className="wrap grid items-center gap-x-16 gap-y-14 py-20 sm:py-24 lg:grid-cols-2">
        <OffsetPhoto
          src={cleaningInPlace}
          alt="Kamuchi technician in a hard hat cleaning between machines"
          position="50% 28%"
        />
        <div>
          <SectionHeading
            left
            eyebrow="The principle"
            title="People take a bath every day. Why should a production machine go without?"
          />
          <div className="lead mt-5 grid gap-4">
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
      </section>

      <section className="on-dark bg-navy-900 py-20 sm:py-24">
        <div className="wrap">
          <SectionHeading eyebrow="The process" title="Seven steps, in this order" />
          <div className="mt-12">
            <CleaningSteps />
          </div>
        </div>
      </section>

      <section className="bg-sky-soft py-20 sm:py-24">
        <div className="wrap grid gap-20">
          <div>
            <SectionHeading eyebrow="Before" title="What we find" />
            <Plates plates={found} />
          </div>
          <div>
            <SectionHeading eyebrow="In progress" title="Our team at work" />
            <Plates plates={working} />
          </div>
        </div>
      </section>

      <section className="wrap py-20 sm:py-24">
        <SectionHeading eyebrow="The result" title="What your plant gains" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <li key={b.title} className="card p-7">
              <IconTile icon={b.icon} tone="pale" />
              <h3 className="t-3 mt-5">{b.title}</h3>
              <p className="note mt-2">{b.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Closing
        title="Find out what is hiding under the dirt on your line"
        text="Describe the equipment and how it runs. We will talk through how to clean and inspect it around your production."
      />
    </>
  );
}
