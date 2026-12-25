import { email, officeList, telHref } from "@/content/site";
import { PageHero } from "@/components/page-hero";
import hero from "@/images/general/commercial-property.jpg";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy Policy",
  "How Kamuchi Engineering collects, uses and protects personal information sent through this website, in line with POPIA.",
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy policy"
        intro="This policy explains what happens to the personal information you send us through this website. It is written with South Africa's Protection of Personal Information Act (POPIA) and Zambia's Data Protection Act in mind."
        image={hero}
        small
      />
      <article className="wrap py-16 lg:py-24 [&_h2]:mt-12 [&_h2]:text-[2rem] [&_h2]:leading-tight [&_h2:first-child]:mt-0 [&_li]:mt-2 [&_p]:mt-4 [&>*]:mx-auto [&>*]:max-w-3xl">
      <h2>Who is responsible</h2>
      <p>
        Kamuchi Engineering Pty Limited (registration 2011/135696/07) in South Africa, and Kamuchi Plan
        Engineering Zambia Ltd (registration 120150136175) in Zambia, are responsible for the information you
        send us.
      </p>

      <h2>What we collect</h2>
      <ul className="list-disc pl-5 marker:text-accent">
        <li>Your name, company name, email address, phone number and country</li>
        <li>The service you need and the message you write</li>
        <li>Documents or photographs you choose to attach to a quotation request</li>
      </ul>
      <p>
        Your name, email, phone number, country, service and message are required so that we can answer you. The
        other details are optional. Please do not send identity numbers, bank details or other sensitive
        information through the forms.
      </p>

      <h2>Why we use it</h2>
      <p>
        We use your details to respond to your enquiry, prepare a quotation and follow up on it. We do not sell
        them, and we do not add you to a marketing list.
      </p>

      <h2>How it reaches us</h2>
      <p>
        The forms send your enquiry to our company mailbox over an encrypted connection to this website. The
        website does not keep a copy. Our website hosting and email providers process the information on our
        behalf, and may do so on servers outside South Africa and Zambia. If you choose WhatsApp, the
        conversation is also covered by WhatsApp&apos;s own privacy policy.
      </p>
      <p>
        To stop spam, the website checks how often enquiries arrive from the same internet address. That check
        is held in memory for a short time and is not linked to your enquiry.
      </p>

      <h2>Cookies and tracking</h2>
      <p>This website does not set advertising or analytics cookies.</p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiries only for as long as we need them to deal with your request, or for as long as the law
        requires.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to see the information we hold about you, ask us to correct or delete it, or object to our
        use of it. Write to{" "}
        <a className="inline-link" href={`mailto:${email}`}>
          {email}
        </a>{" "}
        or call us:
      </p>
      <ul className="list-disc pl-5 marker:text-accent">
        {officeList.map((office) => (
          <li key={office.id}>
            {office.city}:{" "}
            <a className="inline-link" href={telHref(office)}>
              {office.phone}
            </a>
          </li>
        ))}
      </ul>
      <p>
        If you are not satisfied with our answer, you may complain to the Information Regulator in South Africa
        or the Office of the Data Protection Commissioner in Zambia.
      </p>
      </article>
    </>
  );
}
