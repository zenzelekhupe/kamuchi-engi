import { Closing } from "@/components/closing";
import { Gallery } from "@/components/gallery";
import { PageHero } from "@/components/page-hero";
import { ReferenceWall } from "@/components/reference-wall";
import hero from "@/images/site/ceiling-cassette.jpg";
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
        image={hero}
      />
      <Gallery />
      <section className="bg-ivory">
        <div className="wrap py-24 text-center lg:py-36">
          <h2 className="eyebrow font-semibold">Company references</h2>
          <p className="mx-auto mt-4 mb-10 max-w-md">
            Listed separately, because the photographs above are not linked to a named client.
          </p>
          <ReferenceWall />
        </div>
      </section>
      <Closing />
    </>
  );
}
