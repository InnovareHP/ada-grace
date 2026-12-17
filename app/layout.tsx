import type { Metadata, Viewport } from "next";
import { DM_Sans, Tenor_Sans } from "next/font/google";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const tenorSans = Tenor_Sans({
  variable: "--font-tenor-sans",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "adult foster care Ada MI",
    "AFC home Ada Michigan",
    "adult foster care Grand Rapids",
    "senior care Ada Michigan",
    "assisted living Ada MI",
    "wheelchair accessible care home",
    "24/7 senior care Kent County",
    "Ada Grace",
    "SMW Care Services",
  ],
  authors: [{ name: SITE.legalName }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: "Health",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#07366a",
};

const business = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  additionalType: "https://schema.org/MedicalBusiness",
  name: SITE.name,
  alternateName: "Ada Grace Adult Foster Care Home",
  slogan: SITE.tagline,
  description: SITE.description,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-square.png`,
  image: [`${SITE_URL}/opengraph-image.png`, ...SITE.photos.map((p) => `${SITE_URL}${p}`)],
  email: SITE.email,
  telephone: SITE.phone,
  faxNumber: SITE.fax,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  hasMap: SITE.mapsUrl,
  areaServed: [
    { "@type": "City", name: "Ada, Michigan" },
    { "@type": "City", name: "Grand Rapids, Michigan" },
    { "@type": "AdministrativeArea", name: "Kent County, Michigan" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible", value: true },
    { "@type": "LocationFeatureSpecification", name: "24/7 care", value: true },
    { "@type": "LocationFeatureSpecification", name: "Home-cooked meals", value: true },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Adult foster care services",
    itemListElement: SITE.services.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, areaServed: "Ada, Michigan" },
    })),
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: SITE.phone,
      email: SITE.email,
      contactType: "admissions",
      areaServed: "US",
      availableLanguage: "English",
    },
    { "@type": "ContactPoint", telephone: SITE.phoneAlt, contactType: "customer service" },
  ],
  parentOrganization: { "@type": "Organization", name: SITE.legalName },
  sameAs: SITE.sameAs,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    business,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.name,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: SITE.title,
      description: SITE.description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      primaryImageOfPage: `${SITE_URL}/opengraph-image.png`,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${tenorSans.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
