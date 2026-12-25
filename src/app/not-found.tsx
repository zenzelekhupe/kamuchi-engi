import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import hero from "@/images/general/spare-parts.jpg";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      title="We could not find that page"
      intro="The address may have changed, or the link may be out of date."
      image={hero}
    >
      <div className="flex flex-wrap gap-4">
        <Link href="/" className="btn btn-light">
          Go to the home page
        </Link>
        <Link href="/services" className="btn btn-outline">
          Browse our services
        </Link>
      </div>
    </PageHero>
  );
}
