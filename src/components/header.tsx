"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { mainNav, officeList, telHref, whatsappHref } from "@/content/site";
import { Flag } from "./flag";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <header className="no-print sticky top-0 z-40 bg-white shadow-[0_1px_0_var(--color-line)]">
      <div className="on-dark hidden bg-ink text-[0.9rem] text-white lg:block">
        <div className="wrap flex h-10 items-center justify-end gap-8">
          {officeList.map((office) => (
            <a
              key={office.id}
              href={telHref(office)}
              className="flex items-center gap-2.5 hover:underline"
            >
              <Flag code={office.countryCode} className="h-3.5 w-[1.3rem]" />
              <span>{office.city}</span>
              <span className="font-semibold">{office.phone}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        <Link href="/" aria-label="Kamuchi Engineering, home page" className="shrink-0">
          <Logo className="h-14 w-auto lg:h-[4.25rem]" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 text-[0.97rem] font-medium text-ink xl:gap-7">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current(item.href)}
                  className="block border-b-[3px] border-transparent py-2 whitespace-nowrap transition-colors hover:text-red aria-[current=page]:border-red"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/request-a-quote"
            className="btn btn-red hidden min-h-11 px-4 py-2 text-[0.97rem] whitespace-nowrap xs:inline-flex lg:px-5"
          >
            Request a Quote
          </Link>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label="Open menu"
            onClick={() => drawer.current?.showModal()}
            className="grid size-12 place-items-center text-ink lg:hidden"
          >
            <MenuIcon width={28} height={28} />
          </button>
        </div>
      </div>

      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="drawer m-0 ml-auto h-dvh max-h-none w-[min(24rem,100vw)] max-w-none bg-white lg:hidden"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex h-[4.75rem] items-center justify-between border-b border-line px-5">
            <Logo className="h-14 w-auto" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid size-12 place-items-center text-ink"
            >
              <CloseIcon width={26} height={26} />
            </button>
          </div>
          <nav aria-label="Mobile" className="px-5 py-3">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current(item.href)}
                    className="block py-3 text-[1.2rem] font-semibold text-ink aria-[current=page]:text-red"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/request-a-quote" onClick={close} className="btn btn-red mt-5 w-full">
              Request a Quote
            </Link>
          </nav>
          <div className="mt-auto grid gap-4 bg-mist px-5 py-5">
            {officeList.map((office) => (
              <div key={office.id} className="flex items-center justify-between gap-3">
                <div className="leading-snug">
                  <p className="flex items-center gap-2 text-[0.95rem]">
                    <Flag code={office.countryCode} className="h-3.5 w-[1.3rem]" />
                    {office.city}
                  </p>
                  <p className="font-semibold text-ink">{office.phone}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={telHref(office)}
                    aria-label={`Call the ${office.city} office`}
                    className="grid size-12 place-items-center bg-blue text-white"
                  >
                    <PhoneIcon />
                  </a>
                  <a
                    href={whatsappHref(office)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp the ${office.city} office`}
                    className="grid size-12 place-items-center bg-whatsapp text-white"
                  >
                    <WhatsAppIcon />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </header>
  );
}
