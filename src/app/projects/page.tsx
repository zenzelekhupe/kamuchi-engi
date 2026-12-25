import { Closing } from "@/components/closing";
import { Gallery } from "@/components/gallery";
import { ReferenceWall } from "@/components/reference-wall";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/projects",
  "Projects and Gallery",
  "Photographs from the Kamuchi company profile: industrial cleaning, bottle conveyor maintenance, air conditioning and engineering components.",
);

export default function ProjectsPage() {
  return (
    <>
      <section className="sheet pt-14 lg:pt-24">
        <h1 className="t-hero lg:[grid-column:c_1/c_8]">Projects and gallery</h1>
        <p className="prose mt-6 lg:mt-0 lg:self-end lg:[grid-column:c_8/main-end]">
          Cleaning, conveyor and maintenance work on the plant floor, with the equipment and components we supply
          and look after. Every picture here comes from the Kamuchi company profile.
        </p>
      </section>
      <Gallery />
      <section className="sheet bg-concrete py-20 lg:py-32">
        <div className="lg:[grid-column:c_1/c_4]">
          <h2 className="t-3">Company references</h2>
          <p className="prose mt-3">
            Listed separately, because the photographs above are not linked to a named client.
          </p>
        </div>
        <ReferenceWall className="mt-8 lg:mt-0 lg:[grid-column:c_4/main-end]" />
      </section>
      <Closing />
    </>
  );
}
