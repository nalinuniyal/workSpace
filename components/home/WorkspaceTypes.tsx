"use client";

import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { WORKSPACE_TYPES } from "@/lib/constants/workspace-types";

export function WorkspaceTypes() {
  return (
    <section className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="Solutions"
          title="A Workspace Format for Every Stage"
          description="Whether you're a solo founder or a 100-person team, we'll match you to the right format — not just the closest one."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WORKSPACE_TYPES.map((type, i) => {
            const Icon = (Icons[type.icon as keyof typeof Icons] || Icons.Building2) as Icons.LucideIcon;
            return (
              <Link key={type.slug} href={`/workspace-solutions#${type.slug}`} className="group block h-full">
                <GlassCard delay={i * 0.06} className="flex h-full flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{type.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {type.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Learn more
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
