import Image from "next/image";
import { Closing } from "@/components/closing";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import electrical from "@/images/general/mechanical-electrical.jpg";
import fabrication from "@/images/general/fabrication.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/health-safety",
  "Health, Safety and Environment",
  "Kamuchi Engineering's commitments on health and safety, environmental responsibility and quality across its South African and Zambian operations.",
);

const healthSafety = [
  { title: "Prevent injury and illness", text: "Prevent and minimise work-related injuries, illnesses and lost work days among employees, customers and nearby communities." },
  { title: "Manage hazards", text: "Identify, evaluate and manage the hazards and risks in our operations." },
  { title: "Follow safe procedures", text: "Develop and follow effective safety procedures and standards, on and off the work site." },
  { title: "Train our people", text: "Make sure employees are trained to work safely and know how to act in an emergency." },
  { title: "Report and investigate", text: "Report every safety-related incident, then investigate it to prevent a repeat." },
  { title: "Audit our operations", text: "Audit our operations regularly against legal requirements and the other standards we subscribe to." },
];

const environment = [
  "Comply with the environmental requirements that apply to our facilities and work",
  "Prevent pollution, and solve our own pollution and conservation problems",
  "Help government agencies and other official organisations that protect the environment",
  "Manage waste responsibly, starting at the machines that generate it",
  "Promote the principles of reuse and recycling",
];

const quality = [
  { title: "Professional service delivery", text: "A 24-hour service with a guaranteed response time." },
  { title: "Continuous improvement", text: "We set objectives, measure results and improve how we work." },
  { title: "Customer satisfaction", text: "We take a keen interest in each client's needs and tailor the service to them." },
  { title: "Reliable engineering solutions", text: "Work that keeps equipment running and is reported honestly." },
];

export default function HealthSafetyPage() {
  return (
    <>
      <PageHero
        eyebrow="Our commitments"
        title="Health, safety and environment"
        intro="We work beside running machinery, so safety shapes every job."
        image={fabrication}
        position="50% 20%"
      />

      <section id="health-and-safety" className="wrap grid gap-x-20 gap-y-14 py-24 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-6">Health and safety</p>
          <h2 className="t-1">Every employee answers for safety. Management leads on it.</h2>
          <p className="lead mt-7">
            We run our operations to protect our employees, our clients and everyone affected by our daily work.
          </p>
          <dl className="mt-12">
            {healthSafety.map((item) => (
              <div key={item.title} className="grid gap-x-10 gap-y-1 border-t border-line py-6 last:border-b sm:grid-cols-[2fr_3fr] sm:items-baseline">
                <dt className="t-3 text-ink">{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Image
            src={cleaningInPlace}
            alt="Kamuchi technician wearing a hard hat and reflective overalls"
            sizes="(min-width: 1024px) 38vw, 92vw"
            className="reveal aspect-[4/5] w-full object-cover object-top"
          />
          <figcaption className="note mt-4">Hard hat and reflective overalls, during cleaning in place</figcaption>
        </figure>
      </section>

      <section id="environment" className="on-dark bg-night">
        <div className="wrap grid gap-x-20 gap-y-12 py-24 lg:grid-cols-12 lg:py-36">
          <div className="rise lg:col-span-5">
            <p className="eyebrow mb-6">Environment</p>
            <h2 className="t-2">Environmental responsibility</h2>
            <p className="lead mt-7">
              Kamuchi takes up its environmental responsibilities voluntarily, through policy and through action.
            </p>
          </div>
          <ul className="lg:col-span-7">
            {environment.map((item) => (
              <li key={item} className="border-t border-line py-6 font-serif text-[1.55rem] leading-snug text-ink last:border-b">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="quality" className="bg-ivory">
        <div className="wrap grid gap-x-20 gap-y-14 py-24 lg:grid-cols-2 lg:items-center lg:py-36">
          <Image
            src={electrical}
            alt="Gloved technician testing contactors in an electrical panel"
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="reveal aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
          />
          <div>
            <SectionHead eyebrow="Quality" title="Work that is measured, tailored and reported honestly" />
            <dl>
              {quality.map((item) => (
                <div key={item.title} className="border-t border-line py-6 last:border-b">
                  <dt className="t-3 text-ink">{item.title}</dt>
                  <dd className="mt-1.5">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Closing
        title="Need to plan work around a running line?"
        text="Tell us about the site and its safety rules, and we will plan the job with you."
      />
    </>
  );
}
