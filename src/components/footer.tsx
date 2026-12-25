import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { serviceHref, services } from "@/content/services";
import { email, footerDescription, mainNav, officeList, telHref, whatsappHref } from "@/content/site";
import { CurrentYear } from "./current-year";
import { WhatsAppIcon } from "./icons";
import { Logo } from "./logo";

const columns = [
  { title: "Services", links: services.map((s) => ({ label: s.title, href: serviceHref(s.id) })) },
  {
    title: "Company",
    links: [
      ...mainNav.filter((item) => item.href !== "/services"),
      { label: "Industrial cleaning", href: "/industrial-cleaning" },
      { label: "Request a quotation", href: "/request-a-quote" },
    ],
  },
];

const contactLink = "inline-flex items-center gap-2.5 py-1 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="on-dark bg-navy-950">
      <div className="wrap grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label="Kamuchi Engineering, home page" className="inline-block rounded-2xl bg-white px-5 py-3.5">
            <Logo className="h-18 w-auto" />
          </Link>
          <p className="note mt-5 max-w-xs">{footerDescription}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="t-3 text-base!">{column.title}</h2>
            <ul className="note mt-3">
              {column.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="t-3 text-base!">Get in touch</h2>
          <div className="note mt-3 grid gap-5">
            {officeList.map((office) => (
              <div key={office.id}>
                <h3 className="text-white">
                  {office.city}, {office.country}
                </h3>
                <p>{office.legalName}</p>
                <a href={telHref(office)} className={contactLink}>
                  <Phone size={16} className="text-accent" /> {office.phone}
                </a>
                <br />
                <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className={contactLink}>
                  <WhatsAppIcon width={16} height={16} className="text-accent" /> WhatsApp {office.city}
                </a>
              </div>
            ))}
            <a href={`mailto:${email}`} className={contactLink}>
              <Mail size={16} className="text-accent" /> {email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-x-8 gap-y-2 py-6 pr-24 text-[0.82rem] md:flex-row md:flex-wrap md:items-center">
          <p>
            © <CurrentYear /> Kamuchi Engineering Pty Limited
          </p>
          <Link href="/privacy" className="py-1 transition-colors hover:text-white">
            Privacy policy
          </Link>
          <a href="https://www.topss.co.za" target="_blank" rel="noopener" className="py-1 transition-colors hover:text-white lg:ml-auto">
            Designed by Top Service Solutions (Pty) Ltd
          </a>
        </div>
      </div>
    </footer>
  );
}
