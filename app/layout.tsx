import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque, Fraunces, Lato } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { contactInfo } from "@/constants/contact";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

/** Warm but grown-up, for the first screen and the main calls to action. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["italic"],
  display: "swap",
});

const siteUrl = "https://www.aiesec.lk";
const description =
  "AIESEC in Sri Lanka has developed young leaders since 1995. Volunteer, intern or teach abroad, host international talent, or join a university chapter near you.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AIESEC in Sri Lanka | Youth Leadership & Global Exchange",
    template: "%s | AIESEC in Sri Lanka",
  },
  description,
  keywords: [
    "AIESEC Sri Lanka",
    "youth leadership",
    "global volunteer Sri Lanka",
    "international internships",
    "teach abroad",
    "student exchange Sri Lanka",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "AIESEC in Sri Lanka",
    title: "AIESEC in Sri Lanka",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    locale: "en_LK",
  },
  twitter: {
    card: "summary_large_image",
    site: "@aieseclk",
    title: "AIESEC in Sri Lanka",
    description,
    images: ["/og.jpg"],
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#037EF3",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "AIESEC in Sri Lanka",
  url: siteUrl,
  logo: `${siteUrl}/images/navigation/aiesec-logo-blue.png`,
  foundingDate: "1995",
  email: contactInfo.email,
  telephone: contactInfo.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "102/2 Nagahawatta Road",
    addressLocality: "Maharagama",
    postalCode: "10280",
    addressCountry: "LK",
  },
  parentOrganization: { "@type": "NGO", name: "AIESEC International", url: "https://aiesec.org" },
  sameAs: Object.values(contactInfo.socialMedia),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${lato.variable} ${fraunces.variable} ${bricolage.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
