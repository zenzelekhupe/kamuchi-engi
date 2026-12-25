import type { ReactNode } from "react";
import { email, telHref, whatsappHref, type Office } from "@/content/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export function OfficeCard({ office, className = "" }: { office: Office; className?: string }) {
  const place = `${office.city}, ${office.country}`;
  const mapQuery = office.streetAddress && encodeURIComponent(`${office.streetAddress}, ${place}`);

  const rows: [string, ReactNode][] = [
    ["Company", office.legalName],
    ["Email", <a key="email" className="link-light" href={`mailto:${email}`}>{email}</a>],
  ];
  if (mapQuery) {
    rows.push([
      "Address",
      <a
        key="map"
        className="link-light"
        target="_blank"
        rel="noopener noreferrer"
        href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
      >
        {office.streetAddress}, {office.city}
      </a>,
    ]);
  }
  if (office.website) {
    rows.push(["Website", <a key="web" className="link-light" href={office.website.href}>{office.website.label}</a>]);
  }
  rows.push(["Company registration", office.registration]);
  if (office.vat) rows.push(["VAT number", office.vat]);

  return (
    <article className={`on-dark flex flex-col text-white ${className}`}>
      <h2 className="t-2">
        {office.city}
        <span className="block font-serif text-[0.55em] font-normal tracking-normal">{office.country}</span>
      </h2>

      <a
        href={telHref(office)}
        className="mt-12 self-start text-[clamp(2.1rem,1rem+3.4vw,4.1rem)] leading-none font-semibold tracking-[-0.025em] whitespace-nowrap transition-opacity [font-stretch:85%] hover:opacity-75 lg:mt-28"
      >
        {office.phone}
      </a>
      <p className="mt-3">Telephone and WhatsApp</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={telHref(office)} className="btn btn-light">
          <PhoneIcon /> Call {office.city}
        </a>
        <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>

      <dl className="mt-12 grid gap-x-8 gap-y-2 border-t border-white/30 pt-6 sm:grid-cols-[auto_1fr]">
        {rows.map(([term, value]) => (
          <div key={term} className="contents">
            <dt className="text-white/85">{term}</dt>
            <dd className="mb-2 font-semibold sm:mb-0">{value}</dd>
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
