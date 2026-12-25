import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      title="We could not find that page"
      intro="The address may have changed, or the link may be out of date."
    >
        <Link href="/" className="btn btn-red">
          Go to the home page
        </Link>
        <Link href="/services" className="btn btn-outline">
          Browse our services
        </Link>
    </PageHero>
  );
}
