import type { Area } from "@/types";

export const AREAS: Area[] = [
  {
    slug: "c-scheme",
    name: "C Scheme",
    description:
      "Jaipur's premier business district, home to corporate offices, embassies, and consulates. C Scheme offers unmatched connectivity and a prestigious business address.",
    highlights: ["Central business hub", "5-star hotels nearby", "Premium office addresses", "Excellent connectivity"],
    landmarks: ["Civil Lines", "Ashok Nagar", "Statue Circle", "MI Road"],
    image: "/images/areas/c-scheme.jpg",
  },
  {
    slug: "vaishali-nagar",
    name: "Vaishali Nagar",
    description:
      "A rapidly growing residential and commercial hub in West Jaipur, popular with startups and IT companies for its modern infrastructure and affordability.",
    highlights: ["Affordable rentals", "Growing IT corridor", "Modern infrastructure", "Great for startups"],
    landmarks: ["Vaishali Nagar Metro", "Bhakti Nagar", "Nirman Nagar"],
    image: "/images/areas/vaishali-nagar.jpg",
  },
  {
    slug: "malviya-nagar",
    name: "Malviya Nagar",
    description:
      "Close to the airport with excellent retail and commercial development, Malviya Nagar is ideal for teams that need airport accessibility and a vibrant locality.",
    highlights: ["Near airport", "Strong retail ecosystem", "Easy commute", "Mixed-use development"],
    landmarks: ["Jaipur Airport", "Gaurav Tower", "Tonk Road junction"],
    image: "/images/areas/malviya-nagar.jpg",
  },
  {
    slug: "mansarovar",
    name: "Mansarovar",
    description:
      "One of Asia's largest planned residential colonies, Mansarovar has emerged as a strong micro-market for managed offices and coworking spaces serving the western suburbs.",
    highlights: ["Large talent pool nearby", "Metro connectivity", "Cost-effective", "Well planned locality"],
    landmarks: ["Mansarovar Metro", "New Sanganer Road"],
    image: "/images/areas/mansarovar.jpg",
  },
  {
    slug: "jagatpura",
    name: "Jagatpura",
    description:
      "An emerging education and IT hub close to Jaipur's outer ring road, attracting tech parks, universities, and a young workforce.",
    highlights: ["Emerging IT hub", "Close to universities", "New-age developments", "Future growth corridor"],
    landmarks: ["Jagatpura Flyover", "Mahindra SEZ"],
    image: "/images/areas/jagatpura.jpg",
  },
  {
    slug: "tonk-road",
    name: "Tonk Road",
    description:
      "A major commercial artery connecting central Jaipur to the southern suburbs, Tonk Road hosts a mix of corporate offices, showrooms, and managed workspaces.",
    highlights: ["Major commercial corridor", "High visibility", "Well connected", "Diverse business mix"],
    landmarks: ["World Trade Park", "Durgapura"],
    image: "/images/areas/tonk-road.jpg",
  },
  {
    slug: "sitapura",
    name: "Sitapura",
    description:
      "Home to Jaipur's industrial and IT SEZ, Sitapura is the go-to destination for manufacturing-linked offices and large-format managed campuses.",
    highlights: ["Industrial & IT SEZ", "Large floor plates", "Government incentives", "Expansion-ready"],
    landmarks: ["Sitapura Industrial Area", "EPIP"],
    image: "/images/areas/sitapura.jpg",
  },
];

export function getAreaBySlug(slug: string) {
  return AREAS.find((a) => a.slug === slug);
}
