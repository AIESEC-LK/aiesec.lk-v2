import { albumPhotos, spotlightPhotos, type PhotoAsset } from "./photos";
import { links } from "./site";

export type Programme = {
  id: string;
  code: string;
  name: string;
  direction: "Outgoing" | "Incoming";
  /** Brand colour from the AIESEC Blue Book. */
  color: string;
  pitch: string;
  detail: string;
  duration: string;
  href: string;
  cta: string;
  photo: PhotoAsset;
};

export const programmes: Programme[] = [
  {
    id: "ogv",
    code: "oGV",
    name: "Global Volunteer",
    direction: "Outgoing",
    color: "#f85a40",
    pitch: "Volunteer abroad",
    detail: "Six to eight weeks on a social project tied to the UN Sustainable Development Goals, living with a host community.",
    duration: "6 to 8 weeks",
    href: links.signup,
    cta: "Sign up",
    photo: albumPhotos.vietnamDance,
  },
  {
    id: "ogta",
    code: "oGTa",
    name: "Global Talent",
    direction: "Outgoing",
    color: "#0cb9c1",
    pitch: "Intern abroad",
    detail: "Professional internships in marketing, engineering, IT and business, most with a salary or stipend.",
    duration: "6 to 18 months",
    href: links.apply,
    cta: "Apply",
    photo: spotlightPhotos.imTrioLaptop,
  },
  {
    id: "ogte",
    code: "oGTe",
    name: "Global Teacher",
    direction: "Outgoing",
    color: "#f48924",
    pitch: "Teach abroad",
    detail: "Share what you know in schools and institutes around the world, and learn far more than you teach.",
    duration: "6 weeks to 18 months",
    href: links.apply,
    cta: "Apply",
    photo: spotlightPhotos.speakerProfile,
  },
  {
    id: "igv",
    code: "iGV",
    name: "Global Volunteer",
    direction: "Incoming",
    color: "#037ef3",
    pitch: "Volunteer in Sri Lanka",
    detail: "Join a community project on the island, hosted by local members who will show you the Sri Lanka visitors never see.",
    duration: "6 to 8 weeks",
    href: "/sincerely-sri-lankan#volunteer",
    cta: "Search projects",
    photo: spotlightPhotos.delegateBraids,
  },
  {
    id: "igt",
    code: "iGT",
    name: "Global Talent",
    direction: "Incoming",
    color: "#0b1b2e",
    pitch: "Intern in Sri Lanka",
    detail: "Work with Sri Lankan companies and our national partners, with arrival and visa support from our team.",
    duration: "6 to 18 months",
    href: "/sincerely-sri-lankan#intern",
    cta: "Search internships",
    photo: albumPhotos.vietnamSpeaking,
  },
];
