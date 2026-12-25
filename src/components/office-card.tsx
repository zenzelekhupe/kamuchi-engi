import { Building2, FileText, Globe, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { email, telHref, whatsappHref, type Office } from "@/content/site";
import { Flag } from "./flag";
import { WhatsAppIcon } from "./icons";
import { IconTile } from "./ui";

/** `compact` leaves out the registration details, for use outside the contact page. */
export function OfficeCard({ office, compact = false }: { office: Office; compact?: boolean }) {
  const place = `${office.city}, ${office.country}`;
  const mapQuery = office.streetAddress && encodeURIComponent(`${office.streetAddress}, ${place}`);

  const rows: [LucideIcon, string, ReactNode][] = [
    [Phone, "Telephone and WhatsApp", <a key="tel" className="text-lg hover:text-accent" href={telHref(office)}>{office.phone}</a>],
    [Mail, "Email", <a key="email" className="hover:text-accent" href={`mailto:${email}`}>{email}</a>],
    [Building2, "Company", office.legalName],
  ];
  if (!compact) rows.push([FileText, "Company registration", office.registration]);
  if (!compact && office.vat) rows.push([FileText, "VAT number", office.vat]);
  if (!compact && office.website) {
    rows.push([Globe, "Website", <a key="web" className="hover:text-accent" href={office.website.href}>{office.website.label}</a>]);
  }
  if (mapQuery) {
    rows.push([
      MapPin,
      "Address",
      <a
        key="map"
        className="hover:text-accent"
        target="_blank"
        rel="noopener noreferrer"
        href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
      >
        {office.streetAddress}, {office.city}
      </a>,
    ]);
  }

  return (
    <article className="card flex flex-col p-7 sm:p-9">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="t-2">{office.city}</h2>
          <p className="font-semibold text-accent">{office.country}</p>
        </div>
        <Flag code={office.countryCode} className="h-8 w-12 rounded-md" />
      </div>
      <ul className="mt-7 grid gap-5">
        {rows.map(([icon, term, value]) => (
          <li key={term} className="flex items-center gap-4">
            <IconTile icon={icon} tone="pale" />
            <div className="min-w-0">
              <p className="text-[0.82rem]">{term}</p>
              <p className="font-semibold break-words text-ink">{value}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-auto grid gap-3 pt-8 sm:grid-cols-2">
        <a href={telHref(office)} className="btn btn-navy">
          <Phone size={17} /> Call {office.city}
        </a>
        <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
          <WhatsAppIcon width={17} height={17} /> WhatsApp
        </a>
      </div>
      {mapQuery && (
        <iframe
          title={`Map of the ${office.city} office`}
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-8 h-64 w-full rounded-2xl border-0"
        />
      )}
    </article>
  );
}
