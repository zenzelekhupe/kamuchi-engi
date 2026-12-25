import Link from "next/link";
import { services } from "@/content/services";
import { email, footerDescription, mainNav, officeList, telHref, whatsappHref } from "@/content/site";
import { CurrentYear } from "./current-year";
import { Logo } from "./logo";

const columns = [
  {
    title: "Quick links",
    links: [
      ...mainNav,
      { label: "Industrial cleaning", href: "/industrial-cleaning" },
      { label: "Request a quotation", href: "/request-a-quote" },
    ],
  },
  { title: "Services", links: services.map((s) => ({ label: s.title, href: `/services#${s.id}` })) },
];

export function Footer() {
  return (
    <footer className="on-dark border-t border-line bg-night">
      <div className="wrap grid gap-x-10 gap-y-14 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href="/" aria-label="Kamuchi Engineering, home page" className="inline-block">
            <Logo light className="h-24 w-auto" />
          </Link>
          <p className="note mt-7 max-w-sm">{footerDescription}</p>
          <a href={`mailto:${email}`} className="mt-6 inline-block font-serif text-2xl text-ink transition-colors hover:text-accent">
            {email}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-10 lg:col-span-7">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="label text-body!">{column.title}</h2>
              <ul className="mt-4">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="note inline-block py-1.5 transition-colors hover:text-accent">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="grid border-t border-line sm:grid-cols-2">
          {officeList.map((office) => (
            <div key={office.id} className="border-line py-9 not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l sm:not-first:pl-10">
              <h2 className="label text-body!">
                {office.city}, {office.country}
              </h2>
              <a
                href={telHref(office)}
                className="mt-2 inline-block font-serif text-[clamp(2rem,1.4rem+1.8vw,2.8rem)] leading-tight whitespace-nowrap text-ink lining-nums transition-colors hover:text-accent"
              >
                {office.phone}
              </a>
              <p className="note mb-5">{office.legalName}</p>
              <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="link">
                WhatsApp {office.city}
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap note flex flex-col gap-x-8 gap-y-2 py-7 pr-24 text-[0.82rem]! md:flex-row md:flex-wrap md:items-center">
          <p>
            © <CurrentYear /> Kamuchi Engineering Pty Limited
          </p>
          <Link href="/privacy" className="py-1 transition-colors hover:text-ink">
            Privacy policy
          </Link>
          <a href="https://www.topss.co.za" target="_blank" rel="noopener" className="py-1 transition-colors hover:text-ink lg:ml-auto">
            Designed by Top Service Solutions (Pty) Ltd
          </a>
        </div>
      </div>
    </footer>
  );
}
