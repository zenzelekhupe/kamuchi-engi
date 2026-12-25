import { Gallery } from "@/components/gallery";
import { Closing, References } from "@/components/sections";
import { PageHero } from "@/components/ui";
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
        eyebrow="Projects"
        title="Projects and gallery"
        intro="Cleaning, conveyor and maintenance work on the plant floor, with the equipment and components we supply and look after. Every picture here comes from the Kamuchi company profile."
      />
      <Gallery />
      <section className="wrap pb-20 sm:pb-24">
        <References note="Listed separately, because the photographs above are not linked to a named client." />
      </section>
      <Closing />
    </>
  );
}
