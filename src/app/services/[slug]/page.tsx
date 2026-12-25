import { CircleAlert, CircleCheck } from "lucide-react";
import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Closing, ServiceCard } from "@/components/sections";
import { ArrowLink, CheckList, OffsetPhoto, PageHero, SectionHeading } from "@/components/ui";
import { gallery } from "@/content/gallery";
import { serviceCards, serviceHref, serviceOptions, services } from "@/content/services";
import conveyorBend from "@/images/site/conveyor-bend.jpg";
import rooftopUnit from "@/images/site/rooftop-unit.jpg";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

const summary = (id: string) => serviceCards.find((c) => c.href === serviceHref(id))!.text;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) return {};
  return pageMetadata(serviceHref(slug), service.title, `${summary(slug)} From our Johannesburg and Lusaka offices.`);
}

const parts = gallery.filter((item) => item.part).slice(0, 8);

/** Photographs from the company profile, set over the corner of the illustration. */
const insets: Record<string, { src: StaticImageData; alt: string }> = {
  "air-conditioning-refrigeration": { src: rooftopUnit, alt: "Packaged rooftop unit with silver supply and return ducting" },
  "conveyor-maintenance-cleaning": { src: conveyorBend, alt: "Slat chain running round a conveyor bend" },
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.id === slug);
  if (index < 0) notFound();
  const service = services[index];
  const inset = insets[slug];
  const others = [1, 2, 3].map((n) => services[(index + n) % services.length]);
  const query = serviceOptions.includes(service.title) ? `?service=${encodeURIComponent(service.title)}` : "";

  return (
    <>
      <PageHero eyebrow="Our services" title={service.title} intro={service.offer}>
        <Link href={`/request-a-quote${query}`} className="btn btn-red">
          Request a quotation
        </Link>
        <Link href="/services" className="btn btn-outline">
          All services
        </Link>
      </PageHero>

      <section className="wrap grid items-center gap-x-16 gap-y-16 py-20 sm:py-24 lg:grid-cols-2">
        <OffsetPhoto src={service.image} alt={service.alt} ratio="aspect-[4/3]">
          {inset && (
            <Image
              src={inset.src}
              alt={inset.alt}
              sizes="(min-width: 1024px) 16rem, 45vw"
              className="absolute -right-2 -bottom-8 aspect-[4/3] w-[45%] rounded-2xl border-6 border-white object-cover shadow-card-hover lg:-right-6"
            />
          )}
        </OffsetPhoto>
        <div>
          <h2 className="t-1">What we offer</h2>
          <CheckList items={service.includes} className="mt-7 sm:grid-cols-2" />
          {service.link && (
            <p className="mt-8">
              <ArrowLink href={service.link.href}>{service.link.label}</ArrowLink>
            </p>
          )}
        </div>
      </section>

      {slug === "reverse-engineering" && (
        <section aria-label="Components we supply" className="wrap pb-20 sm:pb-24">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {parts.map((part) => (
              <li key={part.src.src} className="card overflow-hidden">
                <div className="bg-[#eef2f5] px-6">
                  <Image src={part.src} alt="" sizes="(min-width: 640px) 16rem, 40vw" className="aspect-square w-full object-contain" />
                </div>
                <p className="p-4 leading-snug font-bold text-ink">{part.title}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="bg-sky-soft py-20 sm:py-24">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {[
            { title: "Problems we address", items: service.problems, icon: CircleAlert, tone: "text-blue" },
            { title: "What you gain", items: service.benefits, icon: CircleCheck, tone: "text-red" },
          ].map(({ title, items, icon: Icon, tone }) => (
            <div key={title} className="card p-7 sm:p-9">
              <h2 className="t-2">{title}</h2>
              <ul className="mt-5 grid gap-4">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 leading-snug">
                    <Icon size={20} className={`shrink-0 ${tone}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-20 sm:py-24">
        <SectionHeading eyebrow="More services" title="What else we can take care of" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {others.map((s) => (
            <ServiceCard key={s.id} card={{ title: s.title, text: summary(s.id), href: serviceHref(s.id), icon: s.icon }} />
          ))}
        </div>
      </section>

      <Closing />
    </>
  );
}
