import Image from "next/image";
import Link from "next/link";
import type { ServiceCard } from "@/content/services";

const styles = {
  large: { ratio: "aspect-[16/10]", title: "text-[1.45rem]", sizes: "(min-width: 1024px) 610px, (min-width: 640px) 48vw, 92vw" },
  medium: { ratio: "aspect-[4/3]", title: "text-[1.25rem]", sizes: "(min-width: 1024px) 400px, (min-width: 640px) 48vw, 92vw" },
  small: { ratio: "aspect-[4/3]", title: "text-[1.15rem]", sizes: "(min-width: 1024px) 300px, (min-width: 640px) 48vw, 92vw" },
};

export function ServiceTile({ service, size }: { service: ServiceCard; size: keyof typeof styles }) {
  const s = styles[size];
  return (
    <article className="group relative">
      <div className={`cut ${size === "large" ? "" : "cut-sm"} overflow-hidden bg-line`}>
        <Image
          src={service.image}
          alt={service.alt}
          sizes={s.sizes}
          className={`${s.ratio} w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
        />
      </div>
      <h3 className={`mt-4 leading-tight ${s.title}`}>
        <Link
          href={service.href}
          className="transition-colors after:absolute after:inset-0 group-hover:text-red"
        >
          {service.title}
        </Link>
      </h3>
      <p className="mt-2">{service.text}</p>
    </article>
  );
}
