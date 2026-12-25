import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Words } from "./words";

/** Every page opens on a photograph that runs behind the header. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  position = "50% 50%",
  small = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image: StaticImageData;
  position?: string;
  small?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={`on-dark relative isolate flex items-end overflow-hidden bg-night ${small ? "min-h-[24rem] lg:min-h-[52svh]" : "min-h-[74svh] lg:min-h-[78svh]"}`}
    >
      <Image
        src={image}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="slow-zoom -z-20 object-cover"
        style={{ objectPosition: position }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(10_11_13/0.88),rgb(10_11_13/0.45)_55%,rgb(10_11_13/0.72))]"
      />
      <div className="wrap pt-40 pb-14 lg:pb-20">
        {eyebrow && <p className="eyebrow fade-in mb-5 text-white!">{eyebrow}</p>}
        <h1 className="t-hero max-w-5xl">
          <Words text={title} />
        </h1>
        {intro && <p className="lead fade-in mt-7 max-w-2xl text-white/85">{intro}</p>}
        {children && <div className="fade-in mt-9">{children}</div>}
      </div>
    </section>
  );
}
