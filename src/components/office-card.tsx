import { email, telHref, whatsappHref, type Office } from "@/content/site";
import { Flag } from "./flag";
import { GlobeIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export function OfficeCard({ office }: { office: Office }) {
  const place = `${office.city}, ${office.country}`;
  const mapQuery = office.streetAddress && encodeURIComponent(`${office.streetAddress}, ${place}`);

  return (
    <article className="flex flex-col border border-line border-t-4 border-t-blue bg-white p-6 sm:p-9">
      <div className="flex items-center gap-4">
        <Flag code={office.countryCode} className="h-9 w-[3.4rem] shrink-0" />
        <h2 className="text-[1.5rem] leading-tight">
          {office.country} office, {office.city}
        </h2>
      </div>
      <p className="mt-3">{office.legalName}</p>

      <p className="mt-6">Telephone and WhatsApp</p>
      <a
        href={telHref(office)}
        className="self-start py-1 text-[1.6rem] leading-tight font-bold whitespace-nowrap text-blue [font-stretch:108%] hover:text-red hover:underline sm:text-[2rem]"
      >
        {office.phone}
      </a>

      <div className="mt-5 grid gap-3 xs:grid-cols-2">
        <a href={telHref(office)} className="btn btn-blue">
          <PhoneIcon /> Call {office.city}
        </a>
        <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>

      <ul className="mt-7 grid gap-3">
        <li className="flex gap-3">
          <MailIcon className="mt-1 shrink-0 text-red" />
          <a href={`mailto:${email}`} className="link">
            {email}
          </a>
        </li>
        <li className="flex gap-3">
          <PinIcon className="mt-1 shrink-0 text-red" />
          <span>
            {office.streetAddress && (
              <>
                {office.streetAddress}
                <br />
              </>
            )}
            {place}
            {mapQuery && (
              <>
                <br />
                <a
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                >
                  Open in Google Maps
                </a>
              </>
            )}
          </span>
        </li>
        {office.website && (
          <li className="flex gap-3">
            <GlobeIcon className="mt-1 shrink-0 text-red" />
            <a href={office.website.href} className="link">
              {office.website.label}
            </a>
          </li>
        )}
      </ul>

      {mapQuery && (
        <iframe
          title={`Map of the ${office.city} office`}
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-6 h-64 w-full border-0"
        />
      )}

      <dl className="mt-7 grid gap-x-6 gap-y-1 border-t border-line pt-5 text-[0.97rem] sm:grid-cols-[auto_1fr]">
        <dt>Company registration</dt>
        <dd className="font-semibold text-ink">{office.registration}</dd>
        {office.vat && (
          <>
            <dt>VAT number</dt>
            <dd className="font-semibold text-ink">{office.vat}</dd>
          </>
        )}
      </dl>
    </article>
  );
}
