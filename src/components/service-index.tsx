"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ServiceCard } from "@/content/services";

/**
 * The service list as a contents page. On wide screens the photograph beside it follows
 * the entry being pointed at or focused; on small screens each entry carries its own.
 */
export function ServiceIndex({ services }: { services: ServiceCard[] }) {
  const [active, setActive] = useState(0);

  return (
    <>
      <ul className="border-t border-ink/25 lg:pb-24 lg:[grid-column:main-start/c_8]">
        {services.map((service, i) => (
          <li key={service.title} className="border-b border-ink/25">
            <Link
              href={service.href}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              data-active={i === active}
              className="group grid grid-cols-[1fr_6.5rem] items-center gap-x-5 py-4 sm:grid-cols-[1fr_9rem] lg:grid-cols-[1.15fr_1fr] lg:gap-x-8 lg:py-[1.15rem]"
            >
              <h3 className="t-3 transition-[color,translate] duration-300 lg:group-data-[active=true]:translate-x-3 lg:group-data-[active=true]:text-red">
                {service.title}
              </h3>
              <p className="note col-start-1 mt-1.5 lg:col-start-2 lg:mt-0">{service.text}</p>
              <Image
                src={service.image}
                alt=""
                sizes="150px"
                className="col-start-2 row-span-2 row-start-1 aspect-square w-full object-cover sm:aspect-[4/3] lg:hidden"
              />
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden overflow-hidden bg-ink lg:row-span-2 lg:row-start-1 lg:block lg:[grid-column:c_9/full-end]">
        {services.map((service, i) => (
          <Image
            key={service.title}
            src={service.image}
            alt={i === active ? service.alt : ""}
            fill
            sizes="38vw"
            className={`object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </>
  );
}
