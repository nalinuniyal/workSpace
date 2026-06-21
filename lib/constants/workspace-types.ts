import type { WorkspaceType } from "@/types";

export const WORKSPACE_TYPES: WorkspaceType[] = [
  {
    slug: "coworking-spaces",
    name: "Coworking Spaces",
    icon: "Users",
    description:
      "Flexible, vibrant shared workspaces with hot desks, high-speed internet, and a built-in community — ideal for freelancers, remote teams, and small startups.",
    features: ["Hot desk & flexi-seating", "High-speed WiFi", "Community events", "Pantry & lounge access", "Flexible monthly plans"],
    idealFor: "Freelancers, remote workers & small teams",
  },
  {
    slug: "dedicated-desks",
    name: "Dedicated Desks",
    icon: "Armchair",
    description:
      "Your own reserved desk in a shared coworking environment — consistent seating with storage, without committing to a private cabin.",
    features: ["Fixed personal desk", "Lockable storage", "24/7 access options", "Meeting room credits"],
    idealFor: "Individuals & small teams wanting consistency",
  },
  {
    slug: "private-cabins",
    name: "Private Cabins",
    icon: "DoorClosed",
    description:
      "Fully enclosed, lockable cabins for teams that need privacy and focus while still enjoying shared amenities like meeting rooms and pantries.",
    features: ["Enclosed private space", "Custom branding option", "Dedicated furniture", "Privacy for calls & meetings"],
    idealFor: "Teams of 3-15 needing privacy",
  },
  {
    slug: "managed-offices",
    name: "Managed Offices",
    icon: "Building2",
    description:
      "Fully customized, built-to-suit office floors managed end-to-end — design, fit-out, facilities, and IT — so you can move in and focus on work.",
    features: ["Custom design & fit-out", "Dedicated floor/suite", "Facility management included", "Scalable seat capacity"],
    idealFor: "Growing companies & enterprise teams",
  },
  {
    slug: "virtual-offices",
    name: "Virtual Offices",
    icon: "Globe",
    description:
      "A prestigious business address for GST registration, company incorporation, and mail handling — without the cost of physical space.",
    features: ["Business address for GST/ROC", "Mail handling & forwarding", "Meeting room day-passes", "Compliance-ready documentation"],
    idealFor: "Startups & remote-first businesses",
  },
  {
    slug: "team-offices",
    name: "Team Offices",
    icon: "Briefcase",
    description:
      "Purpose-built office suites for mid-to-large teams that need a blend of private workstations, breakout zones, and collaborative areas.",
    features: ["Custom layouts for 15-100+ seats", "Breakout & collaboration zones", "Dedicated meeting rooms", "On-site support staff"],
    idealFor: "Mid-size to large teams & enterprises",
  },
];

export function getWorkspaceTypeBySlug(slug: string) {
  return WORKSPACE_TYPES.find((w) => w.slug === slug);
}
