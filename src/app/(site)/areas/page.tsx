import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { ContactCTA } from "@/components/home/ContactCTA";
import { AREAS } from "@/lib/constants/areas";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Areas We Serve in Jaipur",
  description:
    "Find coworking spaces and managed offices across C Scheme, Vaishali Nagar, Malviya Nagar, Mansarovar, Jagatpura, Tonk Road, and Sitapura.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 md:pt-40">
        <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
        <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="container relative">
          <SectionHeading
            eyebrow="Coverage"
            title="Areas We Serve Across Jaipur"
            description="Seven of Jaipur's most active commercial micro-markets, each with its own character, pricing, and ideal use case."
          />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area, i) => (
            <Link key={area.slug} href={`/areas/${area.slug}`} className="group block h-full">
              <GlassCard delay={i * 0.05} className="flex h-full flex-col">
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold">{area.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {area.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> {h}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
