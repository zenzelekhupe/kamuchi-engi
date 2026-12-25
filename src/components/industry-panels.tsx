"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { industries } from "@/content/company";

/** Wide screens: a row of panels, one open at a time. Small screens: a row of cards to swipe. */
export function IndustryPanels() {
  const [active, setActive] = useState(0);

  return (
    <>
      <ul className="hidden h-[38rem] gap-2 lg:flex">
        {industries.map((industry, i) => {
          const open = i === active;
          return (
            <li
              key={industry.id}
              onPointerEnter={() => setActive(i)}
              className="relative min-w-0 basis-0 overflow-hidden transition-[flex-grow] duration-900 ease-luxe"
              style={{ flexGrow: open ? 6 : 1 }}
            >
              <Image src={industry.image} alt="" fill sizes="50vw" className="object-cover" />
              <Link
                href={`/industries#${industry.id}`}
                onFocus={() => setActive(i)}
                className={`on-dark absolute inset-0 transition-colors duration-700 focus-visible:-outline-offset-4 ${open ? "bg-[linear-gradient(to_top,rgb(10_11_13/0.88),rgb(10_11_13/0.15)_70%)]" : "bg-night/60"}`}
              >
                <span
                  className={`absolute bottom-7 left-1/2 -translate-x-1/2 rotate-180 font-serif text-[1.55rem] leading-none whitespace-nowrap text-ink transition-opacity duration-500 [writing-mode:vertical-rl] ${open ? "opacity-0" : ""}`}
                >
                  {industry.title}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 block w-[min(34rem,40vw)] p-9 transition-[opacity,translate] duration-700 ${open ? "delay-200" : "translate-y-5 opacity-0"}`}
                >
                  <span className="t-2 block text-ink">{industry.title}</span>
                  <span className="mt-4 block max-w-md">{industry.text}</span>
                  <span className="link mt-6">See this industry</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] pb-3 lg:hidden">
        {industries.map((industry) => (
          <li key={industry.id} className="on-dark relative h-[27rem] w-[76vw] max-w-[21rem] shrink-0 snap-start overflow-hidden">
            <Image src={industry.image} alt="" fill sizes="80vw" className="object-cover" />
            <Link
              href={`/industries#${industry.id}`}
              className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(to_top,rgb(10_11_13/0.92),rgb(10_11_13/0.1)_80%)] p-6 focus-visible:-outline-offset-4"
            >
              <span className="t-2 text-ink">{industry.title}</span>
              <span className="note mt-3">{industry.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
