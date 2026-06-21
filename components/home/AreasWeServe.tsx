"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { AREAS } from "@/lib/constants/areas";

export function AreasWeServe() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container">
        <SectionHeading
          eyebrow="Coverage"
          title="Areas We Serve Across Jaipur"
          description="Deep partner networks across the city's most active commercial micro-markets — from corporate C Scheme to industrial Sitapura."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area, i) => (
            <Link key={area.slug} href={`/areas/${area.slug}`} className="group block">
              <GlassCard delay={i * 0.05} className="h-full">
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{area.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.highlights.slice(0, 2).map((h) => (
                    <span
                      key={h}
                      className="rounded-full bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
