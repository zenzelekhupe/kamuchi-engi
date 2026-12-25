import type { ReactNode } from "react";
import { email, telHref, whatsappHref, type Office } from "@/content/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export function OfficeCard({ office }: { office: Office }) {
  const place = `${office.city}, ${office.country}`;
  const mapQuery = office.streetAddress && encodeURIComponent(`${office.streetAddress}, ${place}`);

  const rows: [string, ReactNode][] = [
    ["Company", office.legalName],
    ["Email", <a key="email" className="inline-link" href={`mailto:${email}`}>{email}</a>],
  ];
  if (mapQuery) {
    rows.push([
      "Address",
      <a
        key="map"
        className="inline-link"
        target="_blank"
        rel="noopener noreferrer"
        href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
      >
        {office.streetAddress}, {office.city}
      </a>,
    ]);
  }
  if (office.website) {
    rows.push(["Website", <a key="web" className="inline-link" href={office.website.href}>{office.website.label}</a>]);
  }
  rows.push(["Company registration", office.registration]);
  if (office.vat) rows.push(["VAT number", office.vat]);

  return (
    <article className="flex flex-col bg-night p-7 sm:p-12">
      <p className="eyebrow">{office.country}</p>
      <h2 className="t-2 mt-3">{office.city}</h2>
      <a
        href={telHref(office)}
        className="mt-8 self-start font-serif text-[clamp(2.3rem,1.4rem+3.2vw,3.9rem)] leading-none whitespace-nowrap text-ink lining-nums transition-colors hover:text-accent lg:mt-14"
      >
        {office.phone}
      </a>
      <p className="note mt-3">Telephone and WhatsApp</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href={telHref(office)} className="btn btn-light">
          <PhoneIcon width={17} height={17} /> Call {office.city}
        </a>
        <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          <WhatsAppIcon width={18} height={18} /> WhatsApp
        </a>
      </div>

      <dl className="mt-12 grid gap-x-10 gap-y-2 border-t border-line pt-7 sm:grid-cols-[auto_1fr]">
        {rows.map(([term, value]) => (
          <div key={term} className="contents">
            <dt className="note">{term}</dt>
            <dd className="mb-3 text-ink sm:mb-0">{value}</dd>
          </div>
        ))}
      </dl>

      {mapQuery && (
        <iframe
          title={`Map of the ${office.city} office`}
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-8 h-64 w-full border-0"
        />
      )}
    </article>
  );
}
