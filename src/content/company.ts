import {
  Award,
  BadgeCheck,
  BellRing,
  ClipboardList,
  Clock,
  Coins,
  Droplets,
  Eye,
  Gauge,
  GraduationCap,
  Handshake,
  HardHat,
  RefreshCw,
  ScanSearch,
  Search,
  ShieldCheck,
  SprayCan,
  TimerReset,
  Wrench,
} from "lucide-react";
import type { StaticImageData } from "next/image";
import bottling from "@/images/general/bottling.jpg";
import commercialProperty from "@/images/general/commercial-property.jpg";
import foodBeverage from "@/images/general/food-beverage.jpg";
import healthcare from "@/images/general/healthcare.jpg";
import hotels from "@/images/general/hotels.jpg";
import industrialPlants from "@/images/general/industrial-plants.jpg";
import malls from "@/images/general/malls.jpg";
import manufacturing from "@/images/general/manufacturing.jpg";

export const benefits = [
  {
    title: "Reduced production downtime",
    icon: TimerReset,
    text: "Clean machines run with fewer stoppages, and probable causes are easier to find and fix.",
  },
  {
    title: "Improved equipment lifespan",
    icon: Wrench,
    text: "Planned preventive maintenance avoids expensive repairs caused by neglect.",
  },
  {
    title: "Improved plant hygiene",
    icon: Droplets,
    text: "Scheduled cleaning deals with dust and moisture before they build up on equipment.",
  },
  {
    title: "Reduced maintenance costs",
    icon: Coins,
    text: "Dirt forms a paste that wears moving parts. Remove it and you use fewer spares.",
  },
  {
    title: "Early warning of equipment failures",
    icon: BellRing,
    text: "Cleaning exposes worn parts, so we report potential failures before they happen.",
  },
  {
    title: "Improved production efficiency",
    icon: Gauge,
    text: "Your team concentrates on production while we look after the machines.",
  },
  {
    title: "Professional health and safety practices",
    icon: HardHat,
    text: "Safety officers work alongside experienced machine specialists on the plant floor.",
  },
  {
    title: "24-hour service commitment",
    icon: Clock,
    text: "Our values commit us to a 24-hour service with a guaranteed response time.",
  },
];

export type Industry = {
  id: string;
  title: string;
  text: string;
  services: { label: string; href: string }[];
  references?: string[];
  image: StaticImageData;
  alt: string;
};

const link = {
  ac: { label: "Air conditioning and refrigeration", href: "/services/air-conditioning-refrigeration" },
  plant: { label: "Plant maintenance", href: "/services/industrial-plant-maintenance" },
  conveyor: { label: "Conveyor maintenance", href: "/services/conveyor-maintenance-cleaning" },
  packaging: { label: "Packaging engineering", href: "/services/packaging-engineering" },
  auto: { label: "Electrical and automation", href: "/services/plant-maintenance-automation" },
  fab: { label: "Metal fabrication", href: "/services/metal-fabrication" },
  reverse: { label: "Reverse engineering", href: "/services/reverse-engineering" },
  spares: { label: "Spare parts", href: "/services/industrial-spare-parts" },
  cleaning: { label: "Industrial cleaning", href: "/industrial-cleaning" },
};

export const industries: Industry[] = [
  {
    id: "manufacturing",
    title: "Manufacturing and production",
    text: "Production sites generate dirt for as long as they run. We clean and maintain machinery on a schedule so worn parts are found early and the line keeps its hours.",
    services: [link.plant, link.auto, link.fab],
    image: manufacturing,
    alt: "Conveyors running through a modern factory",
  },
  {
    id: "food-beverage",
    title: "Food and beverage processing",
    text: "We were formed to remove microbial, chemical and physical contamination from machinery, which is why hygiene comes first in our food and beverage work.",
    services: [link.cleaning, link.conveyor, link.ac],
    references: ["Zambia Breweries, Lusaka"],
    image: foodBeverage,
    alt: "Rows of sealed glass jars on a production line",
  },
  {
    id: "packaging-bottling",
    title: "Packaging and bottling operations",
    text: "Bottle washers, case washers, conveyors and filler components need constant attention. We clean them, maintain them and supply or reproduce the parts that wear.",
    services: [link.packaging, link.conveyor, link.reverse, link.spares],
    image: bottling,
    alt: "Glass bottles in a filling machine",
  },
  {
    id: "industrial-plants",
    title: "Industrial plants",
    text: "Mechanical, electrical and control maintenance for plants that cannot afford unplanned stoppages, with an actionable list of findings for your engineering department.",
    services: [link.plant, link.auto, link.spares],
    image: industrialPlants,
    alt: "Pipework and valves in an industrial plant",
  },
  {
    id: "commercial-properties",
    title: "Commercial properties",
    text: "Air conditioning and ventilation for office blocks and business premises, from new installations through to servicing and repairs.",
    services: [link.ac, link.auto],
    references: ["Mott McDonald, Rivonia Boulevard", "Bayport House, Rivonia Boulevard", "Sony House, Midrand"],
    image: commercialProperty,
    alt: "Row of outdoor air conditioning units on a commercial roof",
  },
  {
    id: "shopping-centres",
    title: "Shopping centres and malls",
    text: "Cooling and electrical maintenance for retail spaces where tenants and shoppers notice the moment a system fails.",
    services: [link.ac, link.auto],
    references: [
      "Forest Hill Mall, Centurion",
      "Bloed Street Mall, Pretoria",
      "Carousel Mall",
      "Greencity Properties (Arcades)",
    ],
    image: malls,
    alt: "Interior of a large shopping centre",
  },
  {
    id: "hotels",
    title: "Hotels and hospitality",
    text: "Guest comfort depends on air conditioning and refrigeration that work around the clock. We install, service and repair both.",
    services: [link.ac],
    references: ["Andrews Motel"],
    image: hotels,
    alt: "Hotel pool deck in the evening",
  },
  {
    id: "healthcare",
    title: "Healthcare facilities",
    text: "Air conditioning, ventilation and refrigeration maintenance for hospitals and care facilities in the public and private sectors.",
    services: [link.ac, link.auto],
    references: ["Mantsopa Hospital, Free State"],
    image: healthcare,
    alt: "Reception area of a healthcare facility",
  },
];

export const references = [
  { name: "Zambia Breweries", place: "Lusaka" },
  { name: "Mott McDonald", place: "Rivonia Boulevard" },
  { name: "Bayport House", place: "Rivonia Boulevard" },
  { name: "Sony House", place: "Midrand" },
  { name: "ESP", place: "Sandton" },
  { name: "Greencity Properties (Arcades)" },
  { name: "Forest Hill Mall", place: "Centurion" },
  { name: "Bloed Street Mall", place: "Pretoria" },
  { name: "Munelo Technologies", place: "Honeydew" },
  { name: "Mantsopa Hospital", place: "Free State" },
  { name: "Panaservice", place: "Midrand (Makro)" },
  { name: "Carousel Mall" },
  { name: "Andrews Motel" },
];

export const vision =
  "To make Kamuchi Engineering Pty Limited a top African contracting company which will provide customer-tailored engineering solutions with pride and excellence.";

export const mission = [
  "Meet and exceed clients' expectations through individually tailored services.",
  "Build a competitive and sustainable business.",
  "Promote innovation and attract highly skilled personnel.",
];

export const values = [
  { title: "Passion for excellence", icon: Award, text: "We take pride in work that is done properly." },
  { title: "Honesty and transparency", icon: Eye, text: "We do business openly and report what we find." },
  { title: "Strong client relationships", icon: Handshake, text: "We take a keen interest in what each client needs." },
  { title: "Employee development", icon: GraduationCap, text: "We help our people reach their potential and improve their standard of living." },
  { title: "Quality service delivery", icon: BadgeCheck, text: "We commit to a 24-hour service with a guaranteed response time." },
  { title: "Professionalism and accountability", icon: ShieldCheck, text: "Everyone on the team answers for safety and for the standard of the work." },
];

export const cleaningSteps = [
  {
    title: "Inspect",
    icon: Search,
    text: "We check machinery and production equipment for obvious wear, damage or unusual behaviour, and confirm that safety guards and covers are in place.",
  },
  {
    title: "Identify",
    icon: ScanSearch,
    text: "We identify dirt, contamination and potential failures, and trace where the contamination comes from.",
  },
  {
    title: "Clean",
    icon: SprayCan,
    text: "We clean conveyors and production machinery, from frames and legs to bottle washers and motors.",
  },
  {
    title: "Expose",
    icon: Eye,
    text: "With the dirt gone, worn components and possible breakdown risks are visible.",
  },
  {
    title: "Repair",
    icon: Wrench,
    text: "We carry out minor repairs where appropriate.",
  },
  {
    title: "Report",
    icon: ClipboardList,
    text: "We compile an actionable maintenance list for your engineering department to schedule.",
  },
  {
    title: "Sustain",
    icon: RefreshCw,
    text: "We support scheduled maintenance so equipment stays clean and becomes more reliable.",
  },
];
