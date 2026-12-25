import Link from "next/link";
import { services } from "@/content/services";
import { email, footerDescription, mainNav, officeList, telHref, whatsappHref } from "@/content/site";
import { CurrentYear } from "./current-year";
import { Logo } from "./logo";

const quickLinks = [
  ...mainNav,
  { label: "Industrial cleaning", href: "/industrial-cleaning" },
  { label: "Request a quotation", href: "/request-a-quote" },
];

export function Footer() {
  return (
    <footer className="on-dark bg-navy text-[#cdd5e0]">
      <div className="wrap pt-16 lg:pt-28">
        <div className="grid border-t border-white/25 sm:grid-cols-2">
          {officeList.map((office) => (
            <div
              key={office.id}
              className="border-white/25 py-8 not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l sm:not-first:pl-8 lg:py-10 lg:not-first:pl-12"
            >
              <h2 className="text-[1.0625rem] font-medium">
                {office.city}, {office.country}
              </h2>
              <a
                href={telHref(office)}
                className="mt-1 inline-block text-[clamp(1.7rem,1rem+2.2vw,3rem)] leading-tight font-semibold tracking-[-0.02em] whitespace-nowrap text-white transition-opacity [font-stretch:88%] hover:opacity-75"
              >
                {office.phone}
              </a>
              <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className="link-light">
                  WhatsApp {office.city}
                </a>
                <span>{office.legalName}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-x-10 gap-y-12 border-t border-white/25 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Kamuchi Engineering, home page" className="inline-block bg-white px-5 py-4">
              <Logo className="h-[4.75rem] w-auto" />
            </Link>
            <p className="prose mt-6 max-w-sm">{footerDescription}</p>
            <a href={`mailto:${email}`} className="link-light mt-5 inline-block">
              {email}
            </a>
          </div>
          <nav aria-label="Quick links" className="lg:col-span-3">
            <h2 className="sr-only">Quick links</h2>
            <ul>
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services" className="lg:col-span-4">
            <h2 className="sr-only">Our services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="inline-block py-1 transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="note flex flex-col gap-x-8 gap-y-2 border-t border-white/25 py-6 pr-20 sm:flex-row sm:flex-wrap sm:items-center">
          <p>
            © <CurrentYear /> Kamuchi Engineering Pty Limited
          </p>
          <Link href="/privacy" className="py-1 transition-colors hover:text-white">
            Privacy policy
          </Link>
          <a
            href="https://www.topss.co.za"
            target="_blank"
            rel="noopener"
            className="py-1 transition-colors hover:text-white lg:ml-auto"
          >
            Designed by Top Service Solutions (Pty) Ltd
          </a>
        </div>
      </div>
    </footer>
  );
}
