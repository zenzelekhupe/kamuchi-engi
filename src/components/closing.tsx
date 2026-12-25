import Image from "next/image";
import Link from "next/link";
import plant from "@/images/general/industrial-plants.jpg";

/** Last word on a page, set over a photograph that sinks into the footer. */
export function Closing({
  title = "Looking for a reliable engineering and maintenance partner?",
  text = "Tell us what you run and what is giving you trouble. We will tell you what we would do about it.",
  button = "Request a consultation",
  href = "/contact#enquiry",
}: {
  title?: string;
  text?: string;
  button?: string;
  href?: string;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-night">
      <Image src={plant} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-45" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-night),rgb(17_18_21/0.45))]" />
      <div className="wrap grid gap-10 py-28 lg:grid-cols-12 lg:items-end lg:py-44">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-5">Talk to us</p>
          <h2 className="t-1">{title}</h2>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="lead">{text}</p>
          <Link href={href} className="btn btn-light mt-8">
            {button}
          </Link>
        </div>
      </div>
    </section>
  );
}
