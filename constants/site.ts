export const links = {
  signup: "https://signup.aiesec.lk",
  apply: "https://apply.aiesec.lk",
  aiesecOrg: "https://aiesec.org",
  /** Sincerely Sri Lankan, our site for international youth coming to the island (iCX). */
  sincerely: "https://sincerely.aiesec.lk",
  /** Search tools for international youth: iGV volunteer projects and iGT internships in Sri Lanka. */
  igvSearch: "https://igv-searchtool.aiesec.lk",
  igtSearch: "https://igt-searchtool.aiesec.lk",
} as const;

export const navGroups = [
  {
    label: "Go abroad",
    items: [
      { href: "/#programmes", label: "Global Volunteer", note: "Volunteer abroad, 4 or 6 weeks" },
      { href: "/#programmes", label: "Global Talent", note: "Intern abroad" },
      { href: "/#programmes", label: "Global Teacher", note: "Teach abroad" },
    ],
  },
  {
    label: "Come to Sri Lanka",
    items: [
      { href: links.sincerely, label: "Sincerely Sri Lankan", note: "For international youth" },
      { href: links.igvSearch, label: "Volunteer in Sri Lanka", note: "iGV search tool" },
      { href: links.igtSearch, label: "Intern in Sri Lanka", note: "iGT search tool" },
    ],
  },
  {
    label: "About",
    items: [
      { href: "/#chapters", label: "Chapters", note: "Our university chapters" },
      { href: "/partner-portal", label: "Partner portal", note: "Opportunities with our partners" },
      { href: "/#partners", label: "Partners", note: "Organisations we work with" },
    ],
  },
] as const;

export const vision = {
  lead: "Walk into the unknown.",
  payoff: "Unlock the growth.",
} as const;

export const credits = {
  build: "Made with love by Dev.Team of AIESEC in Sri Lanka",
  buildUrl: "https://devteam.aiesec.lk",
  photography: "Photos and videos by NST and their original owners",
  photographyUrl: "https://nextgenstorytellers.aiesec.lk",
} as const;
