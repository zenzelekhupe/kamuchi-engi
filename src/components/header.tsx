"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, officeList, telHref, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "./icons";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => drawer.current?.close();
  const current = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? ("page" as const) : undefined;

  return (
    <header
      className={`no-print sticky top-0 z-40 bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_4px_24px_-12px_rgb(12_34_71/0.35)]" : ""}`}
    >
      <div className="hidden bg-navy-900 text-[0.8rem] text-white md:block">
        <div className="wrap flex h-10 items-center justify-between gap-6">
          <p className="text-white/85">Industrial maintenance, refrigeration and packaging engineering</p>
          <ul className="flex gap-6">
            {officeList.map((office) => (
              <li key={office.id}>
                <a href={telHref(office)} className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap transition-colors hover:text-navy-200">
                  <Phone size={14} />
                  <span className="font-normal text-white/85 max-lg:sr-only">{office.city}</span> {office.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label="Kamuchi Engineering, home page" className="shrink-0">
          <Logo className="h-15 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center xl:gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current(item.href)}
                  className="block rounded-full px-3 py-2 text-[0.9rem] font-semibold whitespace-nowrap text-ink transition-colors hover:bg-navy-50 aria-[current=page]:text-accent xl:px-3.5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/request-a-quote" className="btn btn-red hidden px-5! sm:inline-flex">
            Request a quote
          </Link>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label="Open menu"
            onClick={() => drawer.current?.showModal()}
            className="grid size-12 place-items-center rounded-full border border-navy-200 text-ink transition-colors hover:bg-navy-50 lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <dialog ref={drawer} aria-label="Menu" className="drawer m-0 h-dvh max-h-none w-screen max-w-none bg-white text-body lg:hidden">
        <div className="wrap flex min-h-full flex-col pb-8">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <Logo className="h-15 w-auto" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid size-12 place-items-center rounded-full border border-navy-200 text-ink"
            >
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="pt-3">
            <ul className="grid gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current(item.href)}
                    className="block rounded-xl px-4 py-3 font-semibold text-ink hover:bg-navy-50 aria-[current=page]:bg-red-50 aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/request-a-quote" onClick={close} className="btn btn-red mt-6 w-full">
              Request a quote
            </Link>
          </nav>
          <div className="mt-6 grid gap-3">
            {officeList.map((office) => (
              <div key={office.id} className="flex gap-2">
                <a href={telHref(office)} className="btn btn-outline flex-1">
                  <Phone size={17} /> <span className="sr-only">Call the </span>
                  {office.city}
                  <span className="sr-only"> office</span>
                </a>
                <a
                  href={whatsappHref(office)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp the ${office.city} office`}
                  className="btn btn-outline px-4! text-whatsapp!"
                >
                  <WhatsAppIcon />
                </a>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </header>
  );
}
