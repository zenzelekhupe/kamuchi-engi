import { Cog, Cpu, DraftingCompass, Factory, Flame, Milk, Nut, Snowflake, Zap, type LucideIcon } from "lucide-react";
import type { StaticImageData } from "next/image";
import airConditioning from "@/images/general/air-conditioning.jpg";
import automation from "@/images/general/automation.jpg";
import conveyor from "@/images/general/conveyor.jpg";
import fabrication from "@/images/general/fabrication.jpg";
import packaging from "@/images/general/packaging.jpg";
import plantMaintenance from "@/images/general/plant-maintenance.jpg";
import reverseEngineering from "@/images/general/reverse-engineering.jpg";
import spareParts from "@/images/general/spare-parts.jpg";

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  offer: string;
  includes: string[];
  problems: string[];
  benefits: string[];
  image: StaticImageData;
  alt: string;
  link?: { label: string; href: string };
};

export const services: Service[] = [
  {
    id: "air-conditioning-refrigeration",
    icon: Snowflake,
    title: "Air conditioning and refrigeration",
    offer:
      "We install, service and repair air conditioning, heating, ventilation and refrigeration equipment in offices, hotels, hospitals, homes and industrial plants. Chiller maintenance covers small to medium applications.",
    includes: [
      "Air-conditioning installations",
      "HVAC installations",
      "Chiller maintenance",
      "Air-conditioning servicing and repairs",
      "Refrigeration equipment repairs and maintenance",
    ],
    problems: [
      "Units that no longer hold temperature",
      "Cooling equipment that has missed its servicing",
      "New or renovated spaces that need cooling and ventilation",
    ],
    benefits: [
      "One contractor from installation through to repair",
      "Servicing across a wide range of products",
      "Comfortable buildings and dependable cold storage",
    ],
    image: airConditioning,
    alt: "Rooftop condenser units and insulated ducting on a commercial building",
  },
  {
    id: "industrial-plant-maintenance",
    icon: Factory,
    title: "Industrial plant maintenance",
    offer:
      "We maintain production equipment on a planned schedule and clean it as we go. Cleaning exposes worn parts, so faults are found and reported while there is still time to plan the repair.",
    includes: [
      "Mechanical maintenance",
      "Electrical maintenance",
      "Preventive maintenance",
      "Plant cleaning",
      "Equipment inspections",
      "Potential failure identification",
      "General equipment maintenance",
    ],
    problems: [
      "Unplanned stoppages that interrupt production",
      "In-house teams too stretched for routine maintenance",
      "Dirt and moisture that hide wear and start corrosion",
    ],
    benefits: [
      "Fewer lost production hours",
      "Longer equipment life",
      "Planned work in place of emergency repairs",
    ],
    image: plantMaintenance,
    alt: "Electric motor and stainless steel pipework inside a processing plant",
    link: { label: "How our cleaning and maintenance process works", href: "/industrial-cleaning" },
  },
  {
    id: "conveyor-maintenance-cleaning",
    icon: Cog,
    title: "Conveyor maintenance and cleaning",
    offer:
      "We clean and maintain bottle conveyors from the frames and legs up to the chain, and supply the wearing parts that keep them moving.",
    includes: [
      "Conveyor bends supply and maintenance",
      "Slat chain supply and maintenance",
      "Sprocket maintenance and cleaning",
      "Return roller supply and maintenance",
      "Bearings and bushes",
      "Conveyor cleaning and maintenance",
    ],
    problems: [
      "Slime building up on conveyor legs and frames",
      "Dirt paste that speeds up wear on moving parts",
      "Worn chain, rollers and bushes that stop the line",
    ],
    benefits: [
      "Cleaner lines and better plant hygiene",
      "Less spent on spare parts",
      "Probable causes of stoppages found early",
    ],
    image: conveyor,
    alt: "Bottles moving along a slat chain conveyor in a bottling hall",
  },
  {
    id: "packaging-engineering",
    icon: Milk,
    title: "Packaging engineering solutions",
    offer:
      "We look after packaging and bottling machinery with visual checks, cleanliness checks and general line maintenance. We look for obvious wear, damage or unusual behaviour, and make sure safety guards and covers are in place.",
    includes: [
      "Bottle washer cleaning",
      "Conveyor cleaning",
      "Equipment cleanliness assessments",
      "Packaging machinery maintenance",
      "General production line maintenance",
    ],
    problems: [
      "Contamination on washers, conveyors and surrounding equipment",
      "Soot and dirt on motors, which can cause overheating",
      "Contamination that returns because its source was never found",
    ],
    benefits: [
      "A plan to keep equipment clean, not a one-off wash",
      "Improved plant hygiene",
      "Potential failures picked up during routine checks",
    ],
    image: packaging,
    alt: "Bottles being filled on a rotary filling machine",
  },
  {
    id: "metal-fabrication",
    icon: Flame,
    title: "Metal fabrication",
    offer:
      "We fabricate in mild steel and stainless steel for production environments, with conveyor stands and frames as a core line of work.",
    includes: [
      "Mild steel fabrication",
      "Stainless steel fabrication",
      "Conveyor stands",
      "Conveyor frames",
      "Custom engineering fabrication",
    ],
    problems: [
      "Corroded or damaged conveyor supports",
      "Line changes that need new stands or frames",
      "Parts that have to fit an existing installation",
    ],
    benefits: [
      "Fabrication and maintenance from the same team",
      "Steelwork made to suit your line",
      "A choice of mild or stainless steel",
    ],
    image: fabrication,
    alt: "Welder in protective gear joining steel",
  },
  {
    id: "reverse-engineering",
    icon: DraftingCompass,
    title: "Reverse engineering",
    offer:
      "We reproduce wearing components for bottling and packaging machinery, working from the existing part.",
    includes: [
      "Bottle pads",
      "Lift cylinders",
      "Washer spares",
      "Bellows",
      "Bushes",
      "Filler spares",
    ],
    problems: [
      "Worn components with no spare on the shelf",
      "Machines held up by one small part",
      "Repeat replacement of the same wearing parts",
    ],
    benefits: [
      "Another source for hard-working components",
      "Parts matched to the machine they came from",
      "Support from people who also maintain the equipment",
    ],
    image: reverseEngineering,
    alt: "Machined metal components resting on engineering drawings",
    link: { label: "See the engineering components in our gallery", href: "/projects#engineering-components" },
  },
  {
    id: "plant-maintenance-automation",
    icon: Cpu,
    title: "Plant maintenance and automation",
    offer:
      "Our plant maintenance works cover the electrical, mechanical and control side of production equipment, including electrical repairs, renovations and new installations.",
    includes: [
      "Electrical maintenance",
      "Mechanical maintenance",
      "Control systems",
      "Automation support",
    ],
    problems: [
      "Faults that cross mechanical and electrical systems",
      "Electrical installations that need repair or renovation",
      "Production equipment that needs control and automation support",
    ],
    benefits: [
      "Mechanical, electrical and control work in one contract",
      "Less time spent coordinating contractors",
      "Improved production efficiency",
    ],
    image: automation,
    alt: "Open control panel with wiring, breakers and control modules",
  },
  {
    id: "industrial-spare-parts",
    icon: Nut,
    title: "Industrial spare parts",
    offer:
      "We supply SPX replacement parts, conveyor components and other industrial replacement parts, and can advise on what needs replacing when we maintain your equipment.",
    includes: [
      "Supply of SPX replacement parts",
      "Conveyor components",
      "Industrial replacement components",
    ],
    problems: [
      "Lines waiting for a replacement part",
      "Spares budgets that keep growing",
      "Uncertainty about which part has failed",
    ],
    benefits: [
      "Parts and maintenance from one supplier",
      "Cleaner machines that use fewer spares",
      "Replacement planned before a breakdown",
    ],
    image: spareParts,
    alt: "Assorted steel gears and machine components",
  },
];

export const serviceHref = (id: string) => `/services/${id}`;

export type ServiceCard = {
  title: string;
  text: string;
  href: string;
  icon: LucideIcon;
};

const card = (id: string, text: string, overrides: Partial<ServiceCard> = {}): ServiceCard => {
  const service = services.find((s) => s.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return { title: service.title, text, href: serviceHref(id), icon: service.icon, ...overrides };
};

/** The nine core services on the home page, in the order the company lists them. */
export const serviceCards: ServiceCard[] = [
  card(
    "air-conditioning-refrigeration",
    "Installation, servicing and repair of air conditioning, HVAC, chillers and refrigeration equipment.",
  ),
  card(
    "industrial-plant-maintenance",
    "Planned maintenance, cleaning and inspections that find potential failures before they stop production.",
  ),
  card(
    "conveyor-maintenance-cleaning",
    "Cleaning, upkeep and supply of bends, slat chain, sprockets, rollers, bearings and bushes.",
  ),
  card(
    "packaging-engineering",
    "Bottle washer cleaning, cleanliness assessments and general production line maintenance.",
  ),
  card(
    "plant-maintenance-automation",
    "Mechanical upkeep, electrical repairs, renovations and new installations.",
    {
      title: "Mechanical and electrical maintenance",
      icon: Zap,
    },
  ),
  card("metal-fabrication", "Mild and stainless steel work, including conveyor stands and frames."),
  card("reverse-engineering", "Bottle pads, lift cylinders, washer spares, bellows and bushes."),
  card("industrial-spare-parts", "SPX replacement parts and conveyor components.", {
    title: "Industrial spare parts supply",
  }),
  card("plant-maintenance-automation", "Control systems and automation support for plant equipment.", {
    title: "Control and automation",
  }),
];

export const serviceOptions = [
  ...new Set(serviceCards.map((s) => s.title)),
  "Industrial cleaning",
  "Other or not sure",
];
