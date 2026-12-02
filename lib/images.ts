import type { StaticImageData } from "next/image";

import hero from "@/public/images/site/hero.jpg";
import storyMain from "@/public/images/site/testimonials.jpg";
import storyInset from "@/public/images/site/story.jpg";
import owner from "@/public/images/site/christopher-clark.jpg";
import ext01 from "@/public/images/exterior/ext-01.jpg";
import ext02 from "@/public/images/exterior/ext-02.jpg";
import ext03 from "@/public/images/exterior/ext-03.jpg";
import ext04 from "@/public/images/exterior/ext-04.jpg";
import ext05 from "@/public/images/exterior/ext-05.jpg";
import ext06 from "@/public/images/exterior/ext-06.jpg";
import ext07 from "@/public/images/exterior/ext-07.jpg";
import ext08 from "@/public/images/exterior/ext-08.jpg";
import ext09 from "@/public/images/exterior/ext-09.jpg";
import ext10 from "@/public/images/exterior/ext-10.jpg";
import ext11 from "@/public/images/exterior/ext-11.jpg";
import ext12 from "@/public/images/exterior/ext-12.jpg";
import ext13 from "@/public/images/exterior/ext-13.jpg";
import int01 from "@/public/images/interior/int-01.jpg";
import int02 from "@/public/images/interior/int-02.jpg";
import int03 from "@/public/images/interior/int-03.jpg";
import int04 from "@/public/images/interior/int-04.jpg";
import int05 from "@/public/images/interior/int-05.jpg";
import int06 from "@/public/images/interior/int-06.jpg";
import int07 from "@/public/images/interior/int-07.jpg";
import int08 from "@/public/images/interior/int-08.jpg";
import int09 from "@/public/images/interior/int-09.jpg";

export type Photo = { src: StaticImageData; alt: string; caption?: string };

/** Original photographs from havenconstruction.com (Home, Our Story, Testimonials, Contact). */
export const siteImages = { hero, storyMain, storyInset, owner };

export type HeroTransition =
  | "ken-burns-in"
  | "pan-right"
  | "curtain-wipe"
  | "zoom-out"
  | "vertical-reveal"
  | "pan-left"
  | "diagonal-drift";

export type HeroSlide = {
  src: StaticImageData;
  alt: string;
  position?: string;
  transition: HeroTransition;
};

/** Mixed exterior & interior slides for the Hero auto-slider. */
export const heroSlides: HeroSlide[] = [
  {
    src: hero,
    alt: "Timber pergola project by Haven Construction overlooking the mountains",
    position: "50% 40%",
    transition: "ken-burns-in",
  },
  {
    src: int01,
    alt: "Custom interior craftsmanship by Haven Construction",
    position: "50% 50%",
    transition: "curtain-wipe",
  },
  {
    src: ext01,
    alt: "Mountain top retreat exterior completed by Haven Construction",
    position: "50% 45%",
    transition: "pan-right",
  },
  {
    src: int04,
    alt: "Renovated interior living space by Haven Construction",
    position: "50% 50%",
    transition: "zoom-out",
  },
  {
    src: ext04,
    alt: "Custom home exterior by Haven Construction",
    position: "50% 45%",
    transition: "vertical-reveal",
  },
  {
    src: int07,
    alt: "Interior woodwork and finish detail by Haven Construction",
    position: "50% 50%",
    transition: "pan-left",
  },
  {
    src: ext09,
    alt: "Residential addition exterior by Haven Construction",
    position: "50% 50%",
    transition: "diagonal-drift",
  },
];

/** Original photographs from havenconstruction.com/our-portfolio, in the original order. */
export const exteriorPhotos: Photo[] = [
  { src: ext01, alt: "Haven Construction exterior project 1", caption: "This mountain top retreat was completed in 2008." },
  { src: ext02, alt: "Haven Construction exterior project 2" },
  { src: ext03, alt: "Haven Construction exterior project 3" },
  { src: ext04, alt: "Haven Construction exterior project 4" },
  { src: ext05, alt: "Haven Construction exterior project 5" },
  { src: ext06, alt: "Haven Construction exterior project 6" },
  { src: ext07, alt: "Haven Construction exterior project 7" },
  { src: ext08, alt: "Haven Construction exterior project 8" },
  { src: ext09, alt: "Haven Construction exterior project 9" },
  { src: ext10, alt: "Haven Construction exterior project 10" },
  { src: ext11, alt: "Haven Construction exterior project 11" },
  { src: ext12, alt: "Haven Construction exterior project 12" },
];

export const interiorPhotos: Photo[] = [
  { src: int01, alt: "Haven Construction interior project 1" },
  { src: int02, alt: "Haven Construction interior project 2" },
  { src: int03, alt: "Haven Construction interior project 3" },
  { src: int04, alt: "Haven Construction interior project 4" },
  { src: int05, alt: "Haven Construction interior project 5" },
  { src: int06, alt: "Haven Construction interior project 6" },
  { src: int07, alt: "Haven Construction interior project 7" },
  { src: int08, alt: "Haven Construction interior project 8" },
  { src: int09, alt: "Haven Construction interior project 9" },
];

/** Services — each paired with an original project photograph. */
export const services: { title: string; image: StaticImageData; position?: string }[] = [
  { title: "Custom Homes", image: ext04, position: "50% 45%" },
  { title: "Additions", image: ext09, position: "60% 50%" },
  { title: "Historic Renovations", image: ext07, position: "55% 50%" },
  { title: "Preservations", image: ext13, position: "40% 50%" },
];
