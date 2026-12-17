// Production domain. Override with NEXT_PUBLIC_SITE_URL (e.g. for preview deploys).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://adagraceafc.com"
).replace(/\/$/, "");

export const SITE = {
  name: "Ada Grace",
  legalName: "SMW Care Services",
  tagline: "Comfort. Community. Care.",
  title: "Ada Grace | Adult Foster Care Home in Ada, Michigan",
  description:
    "Ada Grace is a wheelchair-accessible adult foster care (AFC) home in Ada, MI offering 24/7 personal care, home-cooked meals and activities. Schedule a tour.",
  email: "smwcareservices@gmail.com",
  phone: "+1-574-276-8612",
  phoneAlt: "+1-616-284-8651",
  fax: "+1-616-333-7647",
  address: {
    street: "855 Maplehill Avenue SE",
    city: "Ada",
    region: "MI",
    postalCode: "49301",
    country: "US",
  },
  mapsUrl: "https://maps.app.goo.gl/1tAd66K5dXYj5hK37",
  services: [
    "24/7 Compassionate Care",
    "Personalized Assistance",
    "Medication Management",
    "Mobility Support",
    "Personal Care",
    "Home-Cooked Meals",
    "Engaging Activities",
    "Private and Shared Accommodations",
    "Family Involvement",
  ],
  photos: [
    "/images/ada-grace-afc-home-exterior.webp",
    "/images/ada-grace-resident-bedroom.webp",
    "/images/ada-grace-dining-room.webp",
    "/images/ada-grace-accessible-bathroom.webp",
    "/images/ada-grace-backyard.webp",
    "/images/ada-grace-wheelchair-ramp.jpg",
  ],
  sameAs: [
    "https://www.facebook.com/adagraceafc",
    "https://www.linkedin.com/company/adagraceafc",
  ],
} as const;
