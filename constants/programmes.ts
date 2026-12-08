import { albumPhotos, spotlightPhotos, type PhotoAsset } from "./photos";
import { links } from "./site";

export type Programme = {
  id: string;
  name: string;
  /** Brand colour from the AIESEC Blue Book. */
  color: string;
  icon: string;
  duration: string;
  pitch: string;
  detail: string;
  href: string;
  photo: PhotoAsset;
};

export const programmes: Programme[] = [
  {
    id: "global-volunteer",
    name: "Global Volunteer",
    color: "#f85a40",
    icon: "/images/exploreOppotunities/logo-2.png",
    duration: "6 to 8 weeks",
    pitch: "Volunteer on a social project abroad.",
    detail:
      "Work on projects tied to the UN Sustainable Development Goals, live with a host community and come back with a story worth telling.",
    href: links.signup,
    photo: albumPhotos.vietnamDance,
  },
  {
    id: "global-talent",
    name: "Global Talent",
    color: "#0cb9c1",
    icon: "/images/exploreOppotunities/logo-1.png",
    duration: "6 to 18 months",
    pitch: "Intern with a company overseas.",
    detail:
      "Professional internships in marketing, engineering, IT and business, most with a salary or stipend, plus visa and arrival support from the host office.",
    href: links.apply,
    photo: spotlightPhotos.imTrioLaptop,
  },
  {
    id: "global-teacher",
    name: "Global Teacher",
    color: "#f48924",
    icon: "/images/exploreOppotunities/logo-3.png",
    duration: "6 weeks to 18 months",
    pitch: "Teach in a school abroad.",
    detail:
      "Share what you know in classrooms and institutes around the world, and learn far more than you teach.",
    href: links.apply,
    photo: spotlightPhotos.speakerProfile,
  },
];
