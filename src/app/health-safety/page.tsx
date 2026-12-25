import Image from "next/image";
import { Closing } from "@/components/closing";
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
      <section className="on-dark sheet relative isolate content-end overflow-hidden bg-ink text-white lg:min-h-[42rem]">
        <Image
          src={fabrication}
          alt="Welder working in a protective mask and heavy gloves"
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover object-[50%_12%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/50 lg:bg-ink/35" />
        <h1 className="t-hero pt-56 lg:pt-40 lg:pb-16 lg:[grid-column:c_1/c_8]">Health, safety and environment</h1>
        <p className="prose-lead mt-6 pb-12 lg:mt-0 lg:self-end lg:pb-[4.5rem] lg:[grid-column:c_9/main-end]">
          We work beside running machinery, so safety shapes every job.
        </p>
      </section>

      <section id="health-and-safety" className="sheet py-24 lg:py-40">
        <div className="lg:[grid-column:c_1/c_8]">
          <h2 className="t-2">Every employee answers for safety. Management leads on it.</h2>
          <p className="prose-lead mt-7">
            We run our operations to protect our employees, our clients and everyone affected by our daily work.
          </p>
          <dl className="mt-14">
            {healthSafety.map((item) => (
              <div key={item.title} className="grid gap-x-6 gap-y-1 border-t border-line py-5 last:border-b lg:grid-cols-[2fr_3fr] lg:items-baseline">
                <dt className="t-3 font-semibold text-ink [font-stretch:90%]">{item.title}</dt>
                <dd className="prose">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="mt-14 lg:sticky lg:top-[5.25rem] lg:mt-0 lg:self-start lg:[grid-column:c_9/full-end]">
          <Image
            src={cleaningInPlace}
            alt="Kamuchi technician wearing a hard hat and reflective overalls"
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="reveal aspect-[3/4] w-full object-cover object-top"
          />
          <figcaption className="note mt-3">Hard hat and reflective overalls, during cleaning in place</figcaption>
        </figure>
      </section>

      <section id="environment" className="on-dark sheet bg-blue py-20 text-white lg:py-32">
        <h2 className="t-1 lg:[grid-column:c_1/c_9]">Environmental responsibility</h2>
        <p className="prose-lead mt-8 lg:mt-20 lg:[grid-column:c_1/c_5]">
          Kamuchi takes up its environmental responsibilities voluntarily, through policy and through action.
        </p>
        <ul className="prose-lead mt-10 lg:mt-20 lg:[grid-column:c_6/main-end]">
          {environment.map((item) => (
            <li key={item} className="border-t border-white/35 py-5 last:border-b">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="quality" className="sheet py-24 lg:py-36">
        <h2 className="t-2 lg:[grid-column:c_1/c_4]">Quality</h2>
        <dl className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:mt-0 lg:gap-y-14 lg:[grid-column:c_5/main-end]">
          {quality.map((item) => (
            <div key={item.title}>
              <dt className="t-3 font-semibold text-ink [font-stretch:90%]">{item.title}</dt>
              <dd className="prose mt-2">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Closing
        title="Need to plan work around a running line?"
        text="Tell us about the site and its safety rules, and we will plan the job with you."
      />
    </>
  );
}
