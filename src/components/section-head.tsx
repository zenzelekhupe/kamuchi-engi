import Link from "next/link";

/** Eyebrow, headline and an optional link set at the far end of the line. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  link,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="rise mb-12 flex flex-col items-start gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h2 className="t-2">{title}</h2>
        {intro && <p className="lead mt-6 max-w-2xl">{intro}</p>}
      </div>
      {link && (
        <Link href={link.href} className="link shrink-0">
          {link.label}
        </Link>
      )}
    </div>
  );
}
