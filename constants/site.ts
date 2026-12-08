export const links = {
  signup: "https://signup.aiesec.lk",
  apply: "https://apply.aiesec.lk",
  aiesecOrg: "https://aiesec.org",
  /**
   * Opportunity search tools for international applicants (iCX).
   * Placeholder: point these at the national iGV and iGT search tools.
   */
  igvSearch: "https://aiesec.org/search",
  igtSearch: "https://aiesec.org/search",
} as const;

export const navGroups = [
  {
    label: "Go abroad",
    items: [
      { href: "/#programmes", label: "Global Volunteer", note: "Volunteer abroad, 6 to 8 weeks" },
      { href: "/#programmes", label: "Global Talent", note: "Intern abroad" },
      { href: "/#programmes", label: "Global Teacher", note: "Teach abroad" },
    ],
  },
  {
    label: "Come to Sri Lanka",
    items: [
      { href: "/sincerely-sri-lankan", label: "Come to Sri Lanka", note: "For international youth" },
      { href: "/sincerely-sri-lankan#volunteer", label: "Volunteer in Sri Lanka", note: "iGV search tool" },
      { href: "/sincerely-sri-lankan#intern", label: "Intern in Sri Lanka", note: "iGT search tool" },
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
  photography: "Photography by the National Showcasing Team (NST)",
  build: "Built by MCVP CXO & IM 26.27",
  buildUrl: "https://devteam.aiesec.lk",
} as const;
