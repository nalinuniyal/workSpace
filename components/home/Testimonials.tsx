"use client";

import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { TESTIMONIALS } from "@/lib/constants/testimonials";

export function Testimonials() {
  return (
    <section className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="Client Stories"
          title="Trusted by Jaipur's Growing Businesses"
          description="From three-person startups to 50-seat enterprise teams — here's what they say about working with us."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <GlassCard key={t.name} delay={i * 0.07} className="flex h-full flex-col">
              <Quote className="h-8 w-8 text-primary/30" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${idx < t.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
                  />
                ))}
              </div>
              <div className="mt-3 border-t border-border/60 pt-3">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}, {t.company}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
