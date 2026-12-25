import Image from "next/image";
import Link from "next/link";
import { industries } from "@/content/company";

/** Eight photographs side by side. The one being pointed at opens; on touch screens the strip swipes. */
export function IndustryStrip() {
  return (
    <ul className="flex snap-x snap-mandatory overflow-x-auto lg:h-[38rem] lg:snap-none lg:overflow-hidden">
      {industries.map((industry) => (
        <li
          key={industry.id}
          className="group relative h-[27rem] w-[68vw] max-w-[20rem] shrink-0 snap-start overflow-hidden border-r-2 border-navy last:border-0 lg:h-auto lg:w-0 lg:max-w-none lg:shrink lg:grow lg:basis-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-out lg:focus-within:grow-[2.6] lg:hover:grow-[2.6]"
        >
          <Image
            src={industry.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 32vw, 68vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy/45 transition-colors duration-500 group-focus-within:bg-navy/10 group-hover:bg-navy/10" />
          <Link
            href={`/industries#${industry.id}`}
            className="absolute inset-0 flex items-end bg-[linear-gradient(to_top,rgb(19_35_60/0.92),transparent_52%)] p-5 text-[1.25rem] leading-[1.15] font-semibold tracking-[-0.01em] text-white [font-stretch:90%] focus-visible:-outline-offset-4 lg:p-3 lg:text-[0.95rem] xl:p-4 xl:text-[1.05rem] 2xl:p-6 2xl:text-[1.25rem]"
          >
            <span className="lg:w-[6.5rem] xl:w-32 2xl:w-36">{industry.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
