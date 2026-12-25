export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.kamuchi.co.za")
).replace(/\/$/, "");

export const siteName = "Kamuchi Engineering";
export const email = "Kay@Kamuchi.co.za";

export type OfficeId = "johannesburg" | "lusaka";

export type Office = {
  id: OfficeId;
  city: string;
  country: string;
  countryCode: "ZA" | "ZM";
  legalName: string;
  /** Display format. */
  phone: string;
  /** E.164, used for tel: links. */
  phoneE164: string;
  registration: string;
  vat?: string;
  website?: { label: string; href: string };
  /**
   * Leave unset until the company confirms a street address. When it is set,
   * the contact page shows the address with a Google Maps link and map.
   */
  streetAddress?: string;
};

export const offices: Record<OfficeId, Office> = {
  johannesburg: {
    id: "johannesburg",
    city: "Johannesburg",
    country: "South Africa",
    countryCode: "ZA",
    legalName: "Kamuchi Engineering Pty Limited",
    phone: "+27 82 793 0342",
    phoneE164: "+27827930342",
    registration: "2011/135696/07",
    vat: "4580262832",
    website: { label: "www.kamuchi.co.za", href: "https://www.kamuchi.co.za" },
  },
  lusaka: {
    id: "lusaka",
    city: "Lusaka",
    country: "Zambia",
    countryCode: "ZM",
    legalName: "Kamuchi Plan Engineering Zambia Ltd",
    phone: "+260 97 542 7800",
    phoneE164: "+260975427800",
    registration: "120150136175",
  },
};

export const officeList = [offices.johannesburg, offices.lusaka];

export function telHref(office: Office) {
  return `tel:${office.phoneE164}`;
}

export function whatsappHref(
  office: Office,
  text = `Hello Kamuchi Engineering ${office.city}, I would like to ask about your services.`,
) {
  return `https://wa.me/${office.phoneE164.slice(1)}?text=${encodeURIComponent(text)}`;
}

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Health & safety", href: "/health-safety" },
  { label: "Contact", href: "/contact" },
];

export const footerDescription =
  "Engineering, industrial maintenance, refrigeration and packaging solutions for domestic, commercial and industrial clients in South Africa and Zambia.";
