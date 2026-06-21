import type { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactCTA } from "@/components/home/ContactCTA";
import { WORKSPACE_TYPES } from "@/lib/constants/workspace-types";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Workspace Solutions in Jaipur",
  description:
    "Explore coworking spaces, dedicated desks, private cabins, managed offices, virtual offices, and team offices available across Jaipur.",
  path: "/workspace-solutions",
  keywords: ["coworking spaces jaipur", "private cabins jaipur", "managed offices jaipur"],
});

export default function WorkspaceSolutionsPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 md:pt-40">
        <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
        <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="container relative">
          <SectionHeading
            eyebrow="Workspace Solutions"
            title="A Format for Every Way of Working"
            description="From a single hot desk to a fully managed 100-seat office floor — explore every workspace format we help businesses access across Jaipur."
          />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container space-y-10">
          {WORKSPACE_TYPES.map((type, i) => {
            const Icon = (Icons[type.icon as keyof typeof Icons] || Icons.Building2) as Icons.LucideIcon;
            const reversed = i % 2 === 1;
            return (
              <div
                key={type.slug}
                id={type.slug}
                className="glass-strong grid scroll-mt-28 gap-8 rounded-3xl p-8 md:grid-cols-2 md:p-12"
              >
                <div className={reversed ? "md:order-2" : ""}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-glass-lg">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold md:text-3xl">{type.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {type.description}
                  </p>
                  <p className="mt-4 text-sm font-medium text-primary">Ideal for: {type.idealFor}</p>
                  <Button asChild className="btn-glow mt-6">
                    <Link href={`/get-quote?type=${encodeURIComponent(type.name)}`}>
                      Get a Quote for {type.name} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <div className={reversed ? "md:order-1" : ""}>
                  <div className="glass h-full rounded-2xl p-6">
                    <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                      What&apos;s Included
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {type.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
