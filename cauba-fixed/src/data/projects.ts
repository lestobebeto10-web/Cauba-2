export type ProjectCategory =
  | "Institutional"
  | "Defense & Military"
  | "Healthcare"
  | "Urbanism"
  | "Residential"
  | "Cultural";

export type Project = {
  slug: string;
  index: string;
  title: string;
  location: string;
  year: string;
  category: ProjectCategory;
  status: string;
  cover: string;
  blurb: string;
};

import hero from "@/assets/cauba-hero.jpg";
import institutional from "@/assets/cauba-institutional.jpg";
import defense from "@/assets/cauba-defense.jpg";
import healthcare from "@/assets/cauba-healthcare.jpg";
import urbanism from "@/assets/cauba-urbanism.jpg";
import residential from "@/assets/cauba-residential.jpg";
import cultural from "@/assets/cauba-cultural.jpg";
import studioImg from "@/assets/cauba-studio.jpg";

export const HERO = hero;
export const STUDIO_IMG = studioImg;

export const projects: Project[] = [
  {
    slug: "palais-de-la-republique",
    index: "01",
    title: "Palais de la République",
    location: "Bamako, Mali",
    year: "2026",
    category: "Institutional",
    status: "In construction",
    cover: institutional,
    blurb:
      "A monumental seat of state — colonnaded concrete, ceremonial steps, and the long shadow of authority cast across a public plaza.",
  },
  {
    slug: "academie-militaire-du-sahel",
    index: "02",
    title: "Académie Militaire du Sahel",
    location: "Nouakchott, Mauritanie",
    year: "2025",
    category: "Defense & Military",
    status: "Completed",
    cover: defense,
    blurb:
      "A fortified compound of measured silence. Concrete bastions, narrow horizontal slits, gravel forecourts that hold the heat of noon.",
  },
  {
    slug: "hopital-regional-de-mopti",
    index: "03",
    title: "Hôpital Régional de Mopti",
    location: "Mopti, Mali",
    year: "2024",
    category: "Healthcare",
    status: "Completed",
    cover: healthcare,
    blurb:
      "Twelve courtyards organised around the acacia. Lime-washed arcades draw the patient toward shade, water, and the slow recovery of light.",
  },
  {
    slug: "bibliotheque-nationale",
    index: "04",
    title: "Bibliothèque Nationale",
    location: "Niamey, Niger",
    year: "2025",
    category: "Cultural",
    status: "Completed",
    cover: cultural,
    blurb:
      "A vertical library cantilevered above the city. The fluted concrete mass measures the day in twelve precise interior lights.",
  },
  {
    slug: "ville-nouvelle-de-tombouctou",
    index: "05",
    title: "Ville Nouvelle de Tombouctou",
    location: "Tombouctou, Mali",
    year: "2027",
    category: "Urbanism",
    status: "Master plan",
    cover: urbanism,
    blurb:
      "A new settlement of two thousand dwellings — a low, dense fabric of courtyards drawn from the medina and the nomadic camp.",
  },
  {
    slug: "residence-du-fleuve",
    index: "06",
    title: "Résidence du Fleuve",
    location: "Saint-Louis, Sénégal",
    year: "2024",
    category: "Residential",
    status: "Completed",
    cover: residential,
    blurb:
      "A long horizontal slab between the dune and the river. Rammed earth, poured concrete, and a single mirror of water held against the desert.",
  },
];

export const services = [
  { code: "I", name: "Architecture", desc: "Institutional, civic and private commissions of monumental ambition." },
  { code: "II", name: "Urban Design", desc: "Public realm, ceremonial axes, and the thickness of the African street." },
  { code: "III", name: "Master Planning", desc: "New towns, campuses and territorial strategies for the Sahel." },
  { code: "IV", name: "BIM", desc: "Integrated digital delivery from concept through construction documentation." },
  { code: "V", name: "3D Visualization", desc: "Cinematic renders, models and films produced in-house." },
  { code: "VI", name: "Construction Supervision", desc: "On-site direction of works — concrete, earth, stone, finish." },
];

export const philosophy = [
  { n: "i", k: "Climate", v: "Walls thick enough to remember the cool of night through the heat of day." },
  { n: "ii", k: "Identity", v: "A contemporary African idiom — not nostalgic, not borrowed. Of this place, of this hour." },
  { n: "iii", k: "Monumentality", v: "Civic buildings that hold the weight of an institution, and the patience of stone." },
  { n: "iv", k: "Light", v: "Apertures cut as instruments — to measure the season, the prayer, the ceremony." },
  { n: "v", k: "Material", v: "Concrete, rammed earth, lime, laterite, palm. Drawn within a hundred kilometres." },
  { n: "vi", k: "Innovation", v: "BIM, computational form, and the long memory of the master mason — at the same table." },
];
