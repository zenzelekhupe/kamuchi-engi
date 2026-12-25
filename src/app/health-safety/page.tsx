import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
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
        title="Health, safety and environment"
        image={fabrication}
        alt="Welder working in a protective mask and heavy gloves"
        position="50% 45%"
      >
        <p>
          We work beside running machinery, so safety shapes every job. These are the commitments we hold
          ourselves to.
        </p>
      </PageHero>

      <section id="health-and-safety" className="wrap py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className="h-section">Health and safety</h2>
            <p className="lead mt-6">
              We conduct our operations to protect our employees, our clients and everyone affected by our daily
              work. Every employee is accountable for health and safety, and management leads on communicating
              and enforcing the standards.
            </p>
            <dl className="mt-10 grid gap-x-12 sm:grid-cols-2">
              {healthSafety.map((item) => (
                <div key={item.title} className="border-t border-line py-5">
                  <dt className="h-sub font-bold text-ink">{item.title}</dt>
                  <dd className="mt-2">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure>
            <Image
              src={cleaningInPlace}
              alt="Kamuchi technician wearing a hard hat and reflective overalls"
              sizes="(min-width: 1024px) 440px, 92vw"
              className="cut aspect-[3/4] w-full max-w-[27rem] object-cover object-top"
            />
            <figcaption className="mt-3 text-[0.97rem]">
              Hard hat and reflective overalls on site during cleaning in place.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="environment" className="on-dark bg-blue text-white">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <h2 className="h-section">Environmental responsibility</h2>
            <p className="lead mt-6">
              Kamuchi recognises the importance of environmental issues and takes up its responsibilities
              voluntarily, through policy and through action.
            </p>
          </div>
          <ul>
            {environment.map((item) => (
              <li key={item} className="border-b border-white/30 py-4 first:pt-0 last:border-0">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="quality" className="wrap py-20 lg:py-28">
        <h2 className="h-section">Quality</h2>
        <dl className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {quality.map((item) => (
            <div key={item.title} className="border-t-4 border-blue py-6">
              <dt className="h-sub font-bold text-ink">{item.title}</dt>
              <dd className="mt-2">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CtaBand />
    </>
  );
}
