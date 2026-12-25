import { ArrowRight, Building2, Quote } from "lucide-react";
import Link from "next/link";
import { cleaningSteps, references, vision } from "@/content/company";
import type { ServiceCard as Card } from "@/content/services";
import { officeList, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "./icons";
import { ArrowLink, IconTile } from "./ui";

export function ServiceCard({ card, id }: { card: Card; id?: string }) {
  return (
    <article id={id} className="card card-link group flex h-full flex-col p-7">
      <IconTile icon={card.icon} tone="pale" />
      <h3 className="t-3 mt-6">{card.title}</h3>
      <p className="note mt-2 mb-6">{card.text}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
        <ArrowLink href={card.href}>
          Learn more<span className="sr-only"> about {card.title}</span>
        </ArrowLink>
        <Link
          href={`/request-a-quote?service=${encodeURIComponent(card.title)}`}
          className="text-[0.93rem] font-semibold text-ink transition-colors hover:text-accent"
        >
          Get a quote<span className="sr-only"> for {card.title}</span>
        </Link>
      </div>
    </article>
  );
}

/** The dark card that closes the service grid. `wide` runs it along the bottom of a full grid. */
export function NotSureCard({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className={`on-dark flex h-full flex-col items-start justify-between gap-6 rounded-2xl bg-navy-800 p-7 ${wide ? "lg:flex-row lg:items-center lg:p-9" : ""}`}
    >
      <div>
        <h3 className="t-3">Not sure what you need?</h3>
        <p className="note mt-2 max-w-xl">
          Tell us about the building, plant or machine and what it is doing. We will tell you which service fits.
        </p>
      </div>
      <Link href="/contact#enquiry" className="btn btn-red shrink-0">
        Tell us what you need
      </Link>
    </div>
  );
}

export function CleaningSteps() {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {cleaningSteps.map((step, i) => (
        <li key={step.title} className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10">
          <div className="flex items-center justify-between">
            <IconTile icon={step.icon} />
            <span aria-hidden="true" className="text-4xl font-extrabold text-white/20">
              {i + 1}
            </span>
          </div>
          <h3 className="t-3 mt-6">{step.title}</h3>
          <p className="note mt-2">{step.text}</p>
        </li>
      ))}
      <li className="flex flex-col justify-between gap-6 rounded-2xl bg-red p-7">
        <p className="t-3 text-white">Not sure what state your line is in?</p>
        <Link href="/request-a-quote?service=Industrial%20cleaning" className="btn btn-light self-start">
          Start with an inspection
        </Link>
      </li>
    </ol>
  );
}

/** Company references from the 2022 profile. They are a list of names, not of finished projects. */
export function References({ note }: { note?: string }) {
  return (
    <div className="rounded-3xl border-2 border-navy-200 bg-gradient-to-r from-navy-50 to-white p-7 sm:p-10">
      <div className="flex items-start gap-5">
        <IconTile icon={Building2} tone="navy" />
        <div>
          <h2 className="t-2">Company references</h2>
          <p className="mt-1">{note ?? "Names listed as references in our company profile."}</p>
        </div>
      </div>
      <ul className="mt-7 flex flex-wrap gap-2.5">
        {references.map((r) => (
          <li key={r.name} className="rounded-full border border-navy-100 bg-white px-4 py-2 text-[0.93rem] leading-snug">
            <span className="font-semibold text-ink">{r.name}</span>
            {r.place && <span>, {r.place}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function VisionCard() {
  return (
    <figure className="card relative mx-auto max-w-3xl p-8 text-center sm:p-12">
      <Quote size={36} className="mx-auto text-red" />
      <blockquote className="mt-5 text-xl leading-relaxed font-semibold text-ink sm:text-2xl">{vision}</blockquote>
      <figcaption className="eyebrow mt-6">Our vision</figcaption>
    </figure>
  );
}

/** The red band at the end of a page. */
export function Closing({
  title = "Looking for a reliable engineering and maintenance partner?",
  text = "Tell us what you run and what is giving you trouble. We will tell you what we would do about it.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-[radial-gradient(30rem_circle_at_0%_0%,rgb(255_255_255/0.14),transparent),linear-gradient(to_bottom_right,#c4171c,var(--color-red-dark))] py-16 text-center text-white sm:py-20">
      <div className="wrap">
        <h2 className="t-1 mx-auto max-w-2xl text-white">{title}</h2>
        <p className="lead mx-auto mt-4 max-w-2xl text-white/90">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact#enquiry" className="btn btn-light">
            Request a consultation <ArrowRight size={17} />
          </Link>
          {officeList.map((office) => (
            <a key={office.id} href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <WhatsAppIcon width={17} height={17} /> WhatsApp {office.city}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
