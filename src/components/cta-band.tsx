import Link from "next/link";
import { officeList, telHref } from "@/content/site";

export function CtaBand({
  title = "Looking for a reliable engineering and maintenance partner?",
  text = "Tell us what you run and what is giving you trouble. Our Johannesburg and Lusaka teams will take it from there.",
  button = "Request a Consultation",
  href = "/contact#enquiry",
}: {
  title?: string;
  text?: string;
  button?: string;
  href?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-blue text-white">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-40 origin-bottom-right -skew-x-45 bg-red lg:block"
      />
      <div className="wrap relative grid items-center gap-8 py-16 lg:grid-cols-[1.5fr_1fr] lg:py-20">
        <div>
          <h2 className="h-section max-w-2xl">{title}</h2>
          <p className="lead mt-4 max-w-xl">{text}</p>
        </div>
        <div className="lg:pl-6">
          <Link href={href} className="btn btn-light">
            {button}
          </Link>
          <p className="mt-5 leading-loose">
            {officeList.map((office) => (
              <span key={office.id} className="block">
                {office.city}{" "}
                <a href={telHref(office)} className="font-semibold whitespace-nowrap underline underline-offset-4 hover:no-underline">
                  {office.phone}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
