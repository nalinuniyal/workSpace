import type { Metadata } from "next";
import { Target, Eye, Heart, Users2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { ContactCTA } from "@/components/home/ContactCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Workspace Jaipur is an independent workspace consulting platform helping businesses find the right coworking and managed office space across Jaipur.",
  path: "/about",
});

const VALUES = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To make finding the right workspace in Jaipur as simple as one conversation — removing the noise of cold calls and biased sales pitches.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become Jaipur's most trusted workspace marketplace, eventually expanding into curated managed inventory of our own.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "Transparency with clients, fairness to partners, and a genuine bias toward what's right for the business in front of us.",
  },
  {
    icon: Users2,
    title: "Our Team",
    description:
      "A small, hands-on team of local real estate and workspace consultants who personally visit every partner space we recommend.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 md:pt-40">
        <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
        <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="container relative">
          <SectionHeading
            eyebrow="About Us"
            title="Built to Simplify Jaipur's Workspace Search"
            description="We started Workspace Jaipur after watching too many founders waste weeks calling coworking operators one by one. There had to be a better way."
          />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container">
          <div className="glass-strong mx-auto max-w-4xl rounded-3xl p-8 md:p-12">
            <h2 className="font-display text-2xl font-bold">Our Story</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Workspace Jaipur began as a simple observation: businesses moving into Jaipur, or
              expanding within it, had no neutral resource to help them navigate the city&apos;s
              growing coworking and managed office market. Every coworking operator naturally
              promotes its own space — what was missing was someone on the business&apos;s side of
              the table.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Today, we work with over 60 verified coworking, managed office, and virtual office
              partners spanning C Scheme, Vaishali Nagar, Malviya Nagar, Mansarovar, Jagatpura,
              Tonk Road, and Sitapura. We don&apos;t own any of this inventory ourselves — our job
              is purely to understand your requirement and connect you with the partner who fits
              best, whether that&apos;s on cost, location, amenities, or lock-in flexibility.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              As we grow, we&apos;re building toward offering our own curated managed workspace
              inventory directly — but our founding principle stays the same: recommend what&apos;s
              right for the business, not what pays the highest commission.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <GlassCard key={v.title} delay={i * 0.06}>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
