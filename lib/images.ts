/**
 * Every photo on the site, with its licence and credit. No image ships without
 * an entry here; <Figure> renders the credit for CC BY / BY-SA and /credits
 * lists all of them. Rules (team/RULES.md, CEO plan 28 Nov 2026): free-licence
 * or our own photos only, no logos, no named projects, no people presented as
 * our team or clients.
 */
import type { StaticImageData } from "next/image";

import capacitorBank from "@/assets/images/capacitor-bank.jpg";
import gurugramNight from "@/assets/images/gurugram-night-2.jpg";
import gurugramPanorama from "@/assets/images/gurugram-panorama.jpg";
import hvacAirHandler from "@/assets/images/hvac-air-handler.jpg";
import metersIndia from "@/assets/images/meters-india.jpg";
import transmissionErode from "@/assets/images/transmission-erode.jpg";
import windTamilNadu from "@/assets/images/wind-tamil-nadu.jpg";
import windTamilNadu2 from "@/assets/images/wind-tamil-nadu-2.jpg";

export type SiteImage = {
  src: StaticImageData;
  alt: string;
  caption: string;
  author: string;
  license: "CC0" | "Public domain" | "CC BY 2.5" | "CC BY-SA 3.0" | "CC BY-SA 4.0";
  licenseUrl: string;
  sourceUrl: string;
  modified: string;
};

const BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/";

export const IMAGES = {
  meters: {
    src: metersIndia,
    alt: "A row of electricity meters on a wall in an Indian building",
    caption: "Electricity meters, India",
    author: "Balaji Kasirajan",
    license: "CC BY-SA 3.0",
    licenseUrl: BY_SA_3,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Electricity_meters_in_India.JPG",
    modified: "Resized and cropped",
  },
  wind: {
    src: windTamilNadu,
    alt: "Wind turbines beyond a chickpea field in Tamil Nadu",
    caption: "Wind turbines, Tamil Nadu",
    author: "PJeganathan",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Wind_turbines_and_chickpea_field_in_Tamil_Nadu_JEG6245.jpg",
    modified: "Resized and cropped",
  },
  wind2: {
    src: windTamilNadu2,
    alt: "A line of wind turbines on flat farmland in Tamil Nadu",
    caption: "Wind turbines, Tamil Nadu",
    author: "PJeganathan",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Wind_turbines_and_chickpea_field_in_Tamil_Nadu_JEG6247.jpg",
    modified: "Resized and cropped",
  },
  hvac: {
    src: hvacAirHandler,
    alt: "A large green HVAC air handling unit in a plant room",
    caption: "HVAC air handling unit",
    author: "Alf van Beem",
    license: "CC0",
    licenseUrl: CC0,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:HVAC_Air_Handler_Unit,_pic1.JPG",
    modified: "Resized and cropped",
  },
  capacitors: {
    src: capacitorBank,
    alt: "A medium-voltage capacitor bank in an electrical substation",
    caption: "Capacitor bank for power factor correction",
    author: "Rsparks3",
    license: "CC0",
    licenseUrl: CC0,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Substation_capacitor_bank.jpg",
    modified: "Resized and cropped",
  },
  gurugramNight: {
    src: gurugramNight,
    alt: "Gurugram skyline lit up at night",
    caption: "Gurugram at night",
    author: "Dinesh Pratap Singh",
    license: "CC BY 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gurgaon_night.JPG",
    modified: "Resized and cropped",
  },
  gurugramPanorama: {
    src: gurugramPanorama,
    alt: "Panorama of Gurugram's skyline by day",
    caption: "Gurugram skyline",
    author: "Dinesh Pratap Singh",
    license: "CC BY-SA 3.0",
    licenseUrl: BY_SA_3,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gurgaon_Panorama.jpg",
    modified: "Resized and cropped",
  },
  transmission: {
    src: transmissionErode,
    alt: "High-voltage transmission lines over farmland in Erode district, Tamil Nadu",
    caption: "Transmission lines, Erode, Tamil Nadu",
    author: "Mersaleashwaran",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Transmission_Tower_-_Erode_District_-_Tamilnadu_,_India.jpg",
    modified: "Resized and cropped",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;

export function creditLine(img: SiteImage): string | null {
  if (img.license === "CC0" || img.license === "Public domain") return null;
  return `Photo: ${img.author}, ${img.license}, via Wikimedia Commons`;
}
