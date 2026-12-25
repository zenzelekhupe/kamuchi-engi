import Link from "next/link";
import { services } from "@/content/services";
import { email, footerDescription, mainNav, officeList, telHref, whatsappHref } from "@/content/site";
import { CurrentYear } from "./current-year";
import { Flag } from "./flag";
import { Logo } from "./logo";

const quickLinks = [
  ...mainNav,
  { label: "Industrial Cleaning", href: "/industrial-cleaning" },
  { label: "Request a Quotation", href: "/request-a-quote" },
];

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-[0.98rem] text-[#c9ced6]">
      <div className="wrap grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.2fr_1.35fr]">
        <div>
          <Link href="/" aria-label="Kamuchi Engineering, home page" className="cut cut-sm inline-block bg-white py-4 pr-9 pl-5">
            <Logo className="h-20 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs">{footerDescription}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-lg">Quick links</h2>
          <ul className="mt-3">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1 hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="text-lg">Our services</h2>
          <ul className="mt-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="inline-block py-1 hover:text-white hover:underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid content-start gap-7">
          {officeList.map((office) => (
            <div key={office.id}>
              <h2 className="flex items-center gap-2.5 text-lg">
                <Flag code={office.countryCode} className="h-4 w-6" />
                {office.city} office
              </h2>
              <p className="mt-1">{office.legalName}</p>
              <a href={telHref(office)} className="mt-1 inline-block py-0.5 text-[1.15rem] font-semibold text-white hover:underline">
                {office.phone}
              </a>
              <br />
              <a
                href={whatsappHref(office)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-white underline underline-offset-4 hover:no-underline"
              >
                WhatsApp {office.city}
              </a>
            </div>
          ))}
          <div>
            <h2 className="text-lg">Email</h2>
            <a href={`mailto:${email}`} className="inline-block py-1 text-white underline underline-offset-4 hover:no-underline">
              {email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-x-8 gap-y-2 py-6 pr-24 text-[0.92rem] sm:flex-row sm:flex-wrap sm:items-center">
          <p>
            © <CurrentYear /> Kamuchi Engineering Pty Limited
          </p>
          <Link href="/privacy" className="py-1 underline underline-offset-4 hover:text-white">
            Privacy policy
          </Link>
          <p className="sm:ml-auto">
            <a
              href="https://www.topss.co.za"
              target="_blank"
              rel="noopener"
              className="inline-block py-1 underline underline-offset-4 hover:text-white"
            >
              Designed by Top Service Solutions (Pty) Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
