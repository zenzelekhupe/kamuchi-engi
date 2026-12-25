import { CtaBand } from "@/components/cta-band";
import { Gallery } from "@/components/gallery";
import { PageHero } from "@/components/page-hero";
import { references } from "@/content/company";
import conveyorWide from "@/images/site/conveyor-frame-wide.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/projects",
  "Projects and Gallery",
  "Photographs from the Kamuchi company profile: industrial cleaning, bottle conveyor maintenance, air conditioning and engineering components.",
);

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Projects and gallery"
        image={conveyorWide}
        alt="Conveyor frame and supports on a bottling line"
        position="50% 50%"
      >
        <p>
          Cleaning, conveyor and maintenance work on the plant floor, with the equipment and components we
          supply and look after.
        </p>
      </PageHero>
      <Gallery />
      <section className="bg-mist">
        <div className="wrap py-20">
          <h2 className="h-section">Company references</h2>
          <p className="mt-4 max-w-2xl">
            Selected references from our company profile. They are listed separately because the photographs
            above are not linked to a named client.
          </p>
          <ul className="mt-8 grid gap-x-10 border-t-4 border-ink sm:grid-cols-2 lg:grid-cols-3">
            {references.map((r) => (
              <li key={r.name} className="border-b border-line py-3 leading-snug">
                <span className="font-semibold text-ink">{r.name}</span>
                {r.place && <span>, {r.place}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
