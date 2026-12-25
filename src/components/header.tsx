"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { mainNav, officeList, telHref, whatsappHref } from "@/content/site";
import { CloseIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white">
      <div className="flex h-[4.5rem] items-stretch justify-between pl-[max(clamp(1.25rem,4.4vw,4rem),calc((100%-88.02rem)/2))] lg:h-[5.25rem]">
        <Link href="/" aria-label="Kamuchi Engineering, home page" className="flex shrink-0 items-center">
          <Logo className="h-[3.25rem] w-auto lg:h-[3.9rem]" />
        </Link>

        <div className="flex items-stretch">
          <nav aria-label="Main" className="hidden lg:flex">
            <ul className="flex items-stretch gap-6 pr-7 text-[1rem] font-medium text-ink xl:gap-9 xl:pr-12">
              {mainNav.map((item) => (
                <li key={item.href} className="flex">
                  <Link
                    href={item.href}
                    aria-current={current(item.href)}
                    className="relative flex items-center whitespace-nowrap after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/request-a-quote"
            className="hidden items-center bg-red px-6 font-semibold whitespace-nowrap text-white transition-colors hover:bg-red-deep xs:flex xl:px-9"
          >
            Request a quote
          </Link>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label="Open menu"
            onClick={() => drawer.current?.showModal()}
            className="px-5 font-semibold text-ink lg:hidden"
          >
            Menu
          </button>
        </div>
      </div>

      <dialog
        ref={drawer}
        aria-label="Menu"
        className="drawer on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-navy text-white lg:hidden"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex h-[4.5rem] items-stretch justify-between">
            <span className="flex items-center bg-white px-5">
              <Logo className="h-[3.25rem] w-auto" />
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="flex items-center gap-2 px-5 font-semibold"
            >
              Close <CloseIcon width={18} height={18} />
            </button>
          </div>
          <nav aria-label="Mobile" className="px-5 pt-6 pb-8">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current(item.href)}
                    className="flex items-center gap-3 py-[0.4rem] text-[clamp(1.8rem,8.4vw,2.6rem)] leading-tight font-semibold tracking-[-0.025em] [font-stretch:88%] before:h-[3px] before:w-0 before:bg-red aria-[current=page]:before:w-7"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/request-a-quote" onClick={close} className="btn btn-red mt-6">
              Request a quote
            </Link>
          </nav>
          <div className="mt-auto grid grid-cols-2 border-t border-white/25">
            {officeList.map((office) => (
              <div key={office.id} className="border-white/25 px-5 pt-4 not-first:border-l">
                <p className="text-[#cdd5e0]">{office.city}</p>
                <p className="font-semibold whitespace-nowrap">{office.phone}</p>
                <div className="-ml-3 flex">
                  <a
                    href={telHref(office)}
                    aria-label={`Call the ${office.city} office`}
                    className="grid size-12 place-items-center"
                  >
                    <PhoneIcon />
                  </a>
                  <a
                    href={whatsappHref(office)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp the ${office.city} office`}
                    className="grid size-12 place-items-center"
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
