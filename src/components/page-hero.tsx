import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

/**
 * Inner-page header. The photograph is cut at 45 degrees and separated by a white
 * seam, taken from the lattice on the cover of the company profile.
 */
export function PageHero({
  title,
  children,
  image,
  alt,
  position = "center",
}: {
  title: string;
  children: ReactNode;
  image: StaticImageData;
  alt: string;
  position?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-blue text-white">
      <div className="wrap relative z-10 flex items-center py-12 sm:py-14 lg:min-h-[25rem] lg:py-16">
        <div className="lg:w-[52%]">
          <h1 className="h-page">{title}</h1>
          <div className="lead mt-5 max-w-xl">{children}</div>
        </div>
      </div>
      <div className="relative h-60 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[74%] lg:h-auto">
        <div className="absolute inset-0 overflow-hidden lg:right-[-60rem] lg:origin-top-left lg:-skew-x-45 lg:border-l-[14px] lg:border-white">
          <div className="absolute inset-0 lg:right-auto lg:-left-[25rem] lg:w-[calc(26vw+25rem)] lg:origin-top-left lg:skew-x-45">
            <Image
              src={image}
              alt={alt}
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
              style={{ objectPosition: position }}
            />
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 hidden h-20 w-20 bg-red [clip-path:polygon(0_0,100%_100%,0_100%)] lg:block"
      />
    </section>
  );
}
