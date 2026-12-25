import Link from "next/link";

/** Last word on a page. It shares the footer's ground, so the two read as one closing spread. */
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
    <section className="on-dark sheet bg-navy pt-20 text-[#cdd5e0] lg:pt-32">
      <h2 className="t-1 lg:[grid-column:c_1/c_9]">{title}</h2>
      <div className="mt-8 lg:mt-3 lg:[grid-column:c_9/main-end]">
        <p className="prose">{text}</p>
        <Link href={href} className="btn btn-red mt-7">
          {button}
        </Link>
      </div>
    </section>
  );
}
