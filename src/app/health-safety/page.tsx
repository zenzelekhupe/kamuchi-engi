import {
  ClipboardCheck,
  Clock,
  Cog,
  FileSearch,
  GraduationCap,
  HeartPulse,
  ListChecks,
  Smile,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { Closing } from "@/components/sections";
import { CheckList, IconTile, OffsetPhoto, PageHero, SectionHeading } from "@/components/ui";
import electrical from "@/images/general/mechanical-electrical.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/health-safety",
  "Health, Safety and Environment",
  "Kamuchi Engineering's commitments on health and safety, environmental responsibility and quality across its South African and Zambian operations.",
);

const healthSafety = [
  { title: "Prevent injury and illness", icon: HeartPulse, text: "Prevent and minimise work-related injuries, illnesses and lost work days among employees, customers and nearby communities." },
  { title: "Manage hazards", icon: TriangleAlert, text: "Identify, evaluate and manage the hazards and risks in our operations." },
  { title: "Follow safe procedures", icon: ClipboardCheck, text: "Develop and follow effective safety procedures and standards, on and off the work site." },
  { title: "Train our people", icon: GraduationCap, text: "Make sure employees are trained to work safely and know how to act in an emergency." },
  { title: "Report and investigate", icon: FileSearch, text: "Report every safety-related incident, then investigate it to prevent a repeat." },
  { title: "Audit our operations", icon: ListChecks, text: "Audit our operations regularly against legal requirements and the other standards we subscribe to." },
];

const environment = [
  "Comply with the environmental requirements that apply to our facilities and work",
  "Prevent pollution, and solve our own pollution and conservation problems",
  "Help government agencies and other official organisations that protect the environment",
  "Manage waste responsibly, starting at the machines that generate it",
  "Promote the principles of reuse and recycling",
];

const quality = [
  { title: "Professional service delivery", icon: Clock, text: "A 24-hour service with a guaranteed response time." },
  { title: "Continuous improvement", icon: TrendingUp, text: "We set objectives, measure results and improve how we work." },
  { title: "Customer satisfaction", icon: Smile, text: "We take a keen interest in each client's needs and tailor the service to them." },
  { title: "Reliable engineering solutions", icon: Cog, text: "Work that keeps equipment running and is reported honestly." },
];

export default function HealthSafetyPage() {
  return (
    <>
      <PageHero
        eyebrow="Our commitments"
        title="Health, safety and environment"
        intro="We work beside running machinery, so safety shapes every job."
      />

      <section id="health-and-safety" className="wrap grid items-start gap-x-14 gap-y-14 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-38">
          <SectionHeading
            left
            eyebrow="Health and safety"
            title="Every employee answers for safety. Management leads on it."
            text="We run our operations to protect our employees, our clients and everyone affected by our daily work."
          />
          <figure className="mt-10 pl-3 sm:pl-4">
            <OffsetPhoto
              src={cleaningInPlace}
              alt="Kamuchi technician wearing a hard hat and reflective overalls"
              position="50% 24%"
            />
            <figcaption className="note mt-7">Hard hat and reflective overalls, during cleaning in place</figcaption>
          </figure>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {healthSafety.map((item) => (
            <li key={item.title} className="rounded-2xl border border-line bg-sky-soft/70 p-6 sm:p-7">
              <IconTile icon={item.icon} tone="white" />
              <h3 className="t-3 mt-5">{item.title}</h3>
              <p className="note mt-2">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="environment" className="on-dark bg-navy-900 py-20 sm:py-24">
        <div className="wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <SectionHeading
            left
            eyebrow="Environment"
            title="Environmental responsibility"
            text="Kamuchi takes up its environmental responsibilities voluntarily, through policy and through action."
          />
          <div className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10 sm:p-9">
            <CheckList items={environment} className="gap-5! [&_svg]:text-accent" />
          </div>
        </div>
      </section>

      <section id="quality" className="wrap grid items-center gap-x-16 gap-y-14 py-20 sm:py-24 lg:grid-cols-2">
        <OffsetPhoto src={electrical} alt="Gloved technician testing contactors in an electrical panel" panel="red" />
        <div>
          <SectionHeading left eyebrow="Quality" title="Work that is measured, tailored and reported honestly" />
          <ul className="mt-8 grid gap-6">
            {quality.map((item) => (
              <li key={item.title} className="flex gap-4">
                <IconTile icon={item.icon} tone="pale" />
                <div>
                  <h3 className="t-3">{item.title}</h3>
                  <p className="mt-0.5">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing
        title="Need to plan work around a running line?"
        text="Tell us about the site and its safety rules, and we will plan the job with you."
      />
    </>
  );
}
