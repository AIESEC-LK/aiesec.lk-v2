import type { MetadataRoute } from "next";
import { globalPartners, nationalPartners } from "@/constants/patners";

const base = "https://www.aiesec.lk";

export default function sitemap(): MetadataRoute.Sitemap {
  const partnerPages = [...nationalPartners, ...globalPartners]
    .filter((partner) => partner.slug)
    .map((partner) => ({ url: `${base}/partner/${partner.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }));

  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/sincerely-sri-lankan`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/partner-portal`, changeFrequency: "monthly", priority: 0.7 },
    ...partnerPages,
    { url: `${base}/privacy-and-cookie-policy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
