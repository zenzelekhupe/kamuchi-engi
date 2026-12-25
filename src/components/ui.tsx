import { ArrowRight, CircleCheck, type LucideIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Two soft patches of colour behind the opening section of a page. */
function Glow() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 bg-[radial-gradient(26rem_circle_at_100%_0%,var(--color-red-100),transparent),radial-gradient(26rem_circle_at_0%_100%,var(--color-navy-100),transparent)] opacity-70"
    />
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-sky-soft">
      <Glow />
      <div className="wrap py-14 sm:py-20">
        <div className="fade-up max-w-3xl">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h1 className="t-hero">{title}</h1>
          {intro && <p className="lead mt-5">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  left = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  left?: boolean;
}) {
  return (
    <div className={left ? "max-w-2xl" : "mx-auto max-w-2xl text-center"}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="t-1">{title}</h2>
      {text && <p className="lead mt-4">{text}</p>}
    </div>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link">
      {children}
      <ArrowRight size={16} className="shrink-0" />
    </Link>
  );
}

const tiles = {
  red: "bg-red text-white",
  navy: "bg-navy-800 text-white",
  pale: "bg-red-50 text-red ring-1 ring-red-100",
  white: "bg-white text-navy-800 shadow-sm",
};

export function IconTile({ icon: Icon, tone = "red" }: { icon: LucideIcon; tone?: keyof typeof tiles }) {
  return (
    <span className={`tile ${tiles[tone]}`}>
      <Icon size={24} strokeWidth={1.9} />
    </span>
  );
}

export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug font-medium text-ink">
          <CircleCheck size={20} className="shrink-0 text-red" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A rounded photograph resting on a panel of brand colour. */
export function OffsetPhoto({
  src,
  alt,
  panel = "navy",
  ratio = "aspect-[11/10]",
  position,
  preload = false,
  children,
}: {
  src: StaticImageData;
  alt: string;
  panel?: "navy" | "red";
  ratio?: string;
  position?: string;
  preload?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        aria-hidden="true"
        className={`absolute size-full rounded-[2rem] ${panel === "red" ? "-top-4 -right-3 bg-red sm:-right-4" : "-bottom-4 -left-3 bg-navy-800 sm:-left-4"}`}
      />
      <Image
        src={src}
        alt={alt}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        sizes="(min-width: 1280px) 36rem, (min-width: 1024px) 44vw, 92vw"
        className={`relative w-full rounded-[2rem] object-cover shadow-card-hover ${ratio}`}
        style={{ objectPosition: position }}
      />
      {children}
    </div>
  );
}
