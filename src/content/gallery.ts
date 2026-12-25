import type { StaticImageData } from "next/image";
import bottleWasher from "@/images/site/bottle-washer.jpg";
import caseWasher from "@/images/site/case-washer.jpg";
import ceilingCassette from "@/images/site/ceiling-cassette.jpg";
import cleaningInPlace from "@/images/site/cleaning-in-place.jpg";
import conveyorBend from "@/images/site/conveyor-bend.jpg";
import conveyorFrame from "@/images/site/conveyor-frame.jpg";
import conveyorScrub from "@/images/site/conveyor-scrub.jpg";
import conveyorSlime from "@/images/site/conveyor-slime.jpg";
import conveyorTechnician from "@/images/site/conveyor-technician.jpg";
import lineEnclosure from "@/images/site/line-enclosure.jpg";
import motorSoot from "@/images/site/motor-soot.jpg";
import rooftopUnit from "@/images/site/rooftop-unit.jpg";
import bellow from "@/images/parts/bellow.jpg";
import bottlePadBlue from "@/images/parts/bottle-pad-blue.jpg";
import bottlePadFlat from "@/images/parts/bottle-pad-flat.jpg";
import bottlePadRibbed from "@/images/parts/bottle-pad-ribbed.jpg";
import bushes from "@/images/parts/bushes.jpg";
import fillerSeals from "@/images/parts/filler-seals.jpg";
import ringSeals from "@/images/parts/ring-seals.jpg";
import rollerBearing from "@/images/parts/roller-bearing.jpg";
import rollerGreen from "@/images/parts/roller-green.jpg";
import rollerYellow from "@/images/parts/roller-yellow.jpg";
import washerClip from "@/images/parts/washer-clip.jpg";
import washerCup from "@/images/parts/washer-cup.jpg";
import washerFinger from "@/images/parts/washer-finger.jpg";

export const galleryCategories = [
  { id: "industrial-cleaning", label: "Industrial cleaning" },
  { id: "bottle-conveyors", label: "Bottle conveyor maintenance" },
  { id: "packaging-machinery", label: "Packaging machinery" },
  { id: "air-conditioning", label: "Air-conditioning installations" },
  { id: "plant-maintenance", label: "Industrial plant maintenance" },
  { id: "metal-fabrication", label: "Metal fabrication" },
  { id: "engineering-components", label: "Engineering components" },
] as const;

export type GalleryCategory = (typeof galleryCategories)[number]["id"];

export type GalleryItem = {
  src: StaticImageData;
  title: string;
  caption: string;
  categories: GalleryCategory[];
  /** Component pictures sit on a plain background and must not be cropped. */
  part?: boolean;
};

const part = (src: StaticImageData, title: string, caption: string): GalleryItem => ({
  src,
  title,
  caption,
  categories: ["engineering-components"],
  part: true,
});

/** Every image here comes from the 2022 company profile. Captions stay within what it states. */
export const gallery: GalleryItem[] = [
  {
    src: cleaningInPlace,
    title: "Cleaning in place",
    caption: "A Kamuchi technician cleaning between machines on the plant floor.",
    categories: ["industrial-cleaning", "plant-maintenance"],
  },
  {
    src: conveyorTechnician,
    title: "Bottle conveyor, line 2",
    caption: "General cleaning and maintenance of the bottle conveyors at line 2.",
    categories: ["bottle-conveyors", "industrial-cleaning"],
  },
  {
    src: bottleWasher,
    title: "Bottle washer",
    caption: "Bottle washer cleaning in progress.",
    categories: ["packaging-machinery", "industrial-cleaning"],
  },
  {
    src: conveyorScrub,
    title: "Conveyor legs being scrubbed",
    caption: "The team washing down conveyor legs and supports at line 2.",
    categories: ["bottle-conveyors", "industrial-cleaning"],
  },
  {
    src: conveyorSlime,
    title: "Slime on conveyor legs and frames",
    caption: "Condition found on site: slime built up on the conveyor legs and frames.",
    categories: ["bottle-conveyors"],
  },
  {
    src: caseWasher,
    title: "Contaminated case washer",
    caption: "Condition found on site: a heavily contaminated case washer that was not working.",
    categories: ["packaging-machinery"],
  },
  {
    src: motorSoot,
    title: "Soot on a drive motor",
    caption: "Condition found on site: soot on motors can cause overheating and failure.",
    categories: ["plant-maintenance"],
  },
  {
    src: lineEnclosure,
    title: "Enclosure beside the line",
    caption: "Equipment enclosure on the bottling line, photographed during maintenance at line 2.",
    categories: ["plant-maintenance"],
  },
  {
    src: conveyorFrame,
    title: "Conveyor frame and supports",
    caption: "Conveyor steelwork at line 2. We fabricate stands and frames in mild and stainless steel.",
    categories: ["metal-fabrication", "bottle-conveyors"],
  },
  {
    src: conveyorBend,
    title: "Slat chain conveyor bend",
    caption: "A conveyor bend with slat chain, one of the conveyor components we supply and maintain.",
    categories: ["bottle-conveyors", "metal-fabrication"],
  },
  {
    src: rooftopUnit,
    title: "Rooftop unit and ducting",
    caption: "A packaged rooftop air-conditioning unit with supply and return ducting.",
    categories: ["air-conditioning"],
  },
  {
    src: ceilingCassette,
    title: "Ceiling cassette unit",
    caption: "A ceiling-mounted cassette unit in a commercial interior.",
    categories: ["air-conditioning"],
  },
  part(bottlePadBlue, "Bottle pad, segmented", "Bottle pad for bottling machinery."),
  part(bottlePadRibbed, "Bottle pad, ribbed", "Bottle pad with a ribbed face and metal centre."),
  part(bottlePadFlat, "Bottle pad, flat", "Bottle pad with a flat face."),
  part(rollerBearing, "Lift cylinder roller with bearing", "Lift cylinder component."),
  part(rollerGreen, "Lift cylinder roller, green", "Lift cylinder component."),
  part(rollerYellow, "Lift cylinder roller, yellow", "Lift cylinder component."),
  part(washerClip, "Washer clip", "Bottle washer spare."),
  part(washerCup, "Washer bottle holder", "Bottle washer spare."),
  part(washerFinger, "Washer finger", "Bottle washer spare."),
  part(bellow, "Bellow", "Bellow for filling machinery."),
  part(ringSeals, "Rings", "Ring components for filling machinery."),
  part(fillerSeals, "Filler seals", "Seals for filling machinery."),
  part(bushes, "Bushes", "Bushes and filler spares in several sizes."),
];
