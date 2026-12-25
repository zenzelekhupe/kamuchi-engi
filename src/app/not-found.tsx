import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap py-24 lg:py-36">
      <h1 className="t-1">We could not find that page</h1>
      <p className="prose-lead mt-5 max-w-xl">The address may have changed, or the link may be out of date.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-red">
          Go to the home page
        </Link>
        <Link href="/services" className="btn btn-outline">
          Browse our services
        </Link>
      </div>
    </section>
  );
}
