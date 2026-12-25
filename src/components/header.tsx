"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { mainNav, officeList, telHref, whatsappHref } from "@/content/site";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";

const serviceLinks = [
  ...services.map((s) => ({ label: s.title, href: `/services#${s.id}` })),
  { label: "Industrial cleaning", href: "/industrial-cleaning" },
];

/** Clear over the opening photograph, ivory once the page moves. It steps aside while reading down. */
export function Header() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [panel, setPanel] = useState(false);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setPanel(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) < 5) return;
      setHidden(y > 500 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => drawer.current?.close();
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);
  const solid = scrolled || panel;

  return (
    <header
      onPointerLeave={() => setPanel(false)}
      onKeyDown={(e) => e.key === "Escape" && setPanel(false)}
      className={`no-print fixed inset-x-0 top-0 z-40 transition-[translate,background-color,box-shadow] duration-700 ease-luxe focus-within:translate-y-0 ${solid ? "bg-ivory shadow-[0_1px_0_rgb(17_18_21/0.1)]" : "on-dark bg-[linear-gradient(to_bottom,rgb(10_11_13/0.55),transparent)]"} ${hidden && !panel ? "-translate-y-full" : ""}`}
    >
      <div
        className={`wrap flex items-center justify-between gap-6 transition-[height] duration-700 ease-luxe ${solid ? "h-20" : "h-24 lg:h-28"}`}
      >
        <Link href="/" aria-label="Kamuchi Engineering, home page" className="shrink-0">
          <Logo light={!solid} className={`w-auto transition-[height] duration-700 ease-luxe ${solid ? "h-14" : "h-16 lg:h-[4.75rem]"}`} />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current(item.href)}
                  onPointerEnter={() => setPanel(item.href === "/services")}
                  onFocus={() => setPanel(false)}
                  className="relative block py-3 text-[0.75rem] font-semibold tracking-[0.18em] whitespace-nowrap text-ink uppercase after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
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
            className={`btn hidden min-h-11! px-5! py-2! sm:inline-flex ${solid ? "btn-red" : "btn-outline"}`}
          >
            Request a quote
          </Link>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label="Open menu"
            onClick={() => drawer.current?.showModal()}
            className="-mr-3 grid size-12 place-items-center text-ink xl:hidden"
          >
            <MenuIcon width={26} height={26} strokeWidth={1.4} />
          </button>
        </div>
      </div>

      {panel && (
        <div className="absolute inset-x-0 top-full hidden border-t border-line bg-ivory shadow-[0_1px_0_rgb(17_18_21/0.1)] xl:block">
          <div className="fade-panel wrap grid grid-cols-12 gap-10 py-12">
            <div className="col-span-4">
              <p className="eyebrow mb-4">Services</p>
              <p className="t-3 max-w-xs text-ink">Cool the building, clean the line, fix the machine, make the part.</p>
            </div>
            <ul className="col-span-8 grid grid-cols-2 gap-x-10">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setPanel(false)}
                    className="block border-b border-line py-3.5 font-serif text-[1.45rem] leading-tight font-medium text-ink transition-[color,padding] duration-500 hover:pl-3 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <dialog ref={drawer} aria-label="Menu" className="drawer on-light m-0 h-dvh max-h-none w-screen max-w-none bg-ivory text-body xl:hidden">
        <div className="wrap flex min-h-full flex-col pb-8">
          <div className="flex h-24 shrink-0 items-center justify-between">
            <Logo className="h-16 w-auto" />
            <button type="button" aria-label="Close menu" onClick={close} className="-mr-3 grid size-12 place-items-center text-ink">
              <CloseIcon width={26} height={26} strokeWidth={1.4} />
            </button>
          </div>
          <nav aria-label="Mobile" className="pt-2">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current(item.href)}
                    className="block py-3 font-serif text-[clamp(1.8rem,8vw,2.4rem)] leading-tight text-ink aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/request-a-quote" onClick={close} className="btn btn-red mt-7 w-full">
              Request a quote
            </Link>
          </nav>
          <div className="mt-auto grid grid-cols-2 gap-4 pt-8">
            {officeList.map((office) => (
              <div key={office.id}>
                <p className="note">{office.city}</p>
                <p className="font-semibold whitespace-nowrap text-ink">{office.phone}</p>
                <div className="-ml-3 flex text-ink">
                  <a href={telHref(office)} aria-label={`Call the ${office.city} office`} className="grid size-11 place-items-center">
                    <PhoneIcon strokeWidth={1.5} />
                  </a>
                  <a
                    href={whatsappHref(office)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp the ${office.city} office`}
                    className="grid size-11 place-items-center"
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
