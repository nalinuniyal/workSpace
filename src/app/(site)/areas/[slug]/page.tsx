import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Landmark, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { ContactCTA } from "@/components/home/ContactCTA";
import { AREAS, getAreaBySlug } from "@/lib/constants/areas";
import { WORKSPACE_TYPES } from "@/lib/constants/workspace-types";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};

  return buildMetadata({
    title: `Coworking & Office Space in ${area.name}, Jaipur`,
    description: `${area.description} Find verified coworking spaces and managed offices in ${area.name} through Workspace Jaipur.`,
    path: `/areas/${area.slug}`,
    keywords: [`coworking space ${area.name.toLowerCase()}`, `office space ${area.name.toLowerCase()} jaipur`],
  });
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const otherAreas = AREAS.filter((a) => a.slug !== area.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Areas", path: "/areas" },
              { name: area.name, path: `/areas/${area.slug}` },
            ])
          ),
        }}
      />

      <section className="relative overflow-hidden pb-16 pt-32 md:pt-40">
        <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
        <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="container relative">
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/areas" className="hover:text-primary">Areas</Link>
            <span>/</span>
            <span className="text-foreground">{area.name}</span>
          </nav>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <MapPin className="h-3.5 w-3.5" /> Jaipur
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">{area.name}</h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {area.description}
            </p>
            <Button asChild size="lg" className="btn-glow mt-8">
              <Link href={`/get-quote?location=${encodeURIComponent(area.name)}`}>
                Find Workspace in {area.name} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container grid gap-8 md:grid-cols-2">
          <GlassCard>
            <h2 className="font-display text-lg font-semibold">Why Choose {area.name}</h2>
            <ul className="mt-4 space-y-3">
              {area.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {h}
                </li>
              ))}
            </ul>
          </GlassCard>
          <GlassCard>
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
              <Landmark className="h-5 w-5 text-primary" /> Nearby Landmarks
            </h2>
            <ul className="mt-4 space-y-3">
              {area.landmarks.map((l) => (
                <li key={l} className="text-sm text-muted-foreground">{l}</li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container">
          <SectionHeading
            eyebrow="Available Formats"
            title={`Workspace Types in ${area.name}`}
            description="All formats below are available through our partner network in this area, subject to current inventory."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORKSPACE_TYPES.map((type, i) => (
              <GlassCard key={type.slug} delay={i * 0.05}>
                <h3 className="font-display text-base font-semibold">{type.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{type.idealFor}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container">
          <h2 className="font-display text-xl font-semibold">Explore Other Areas</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {otherAreas.map((a) => (
              <Link
                key={a.slug}
                href={`/areas/${a.slug}`}
                className="glass flex items-center justify-between rounded-xl p-4 text-sm font-medium transition-colors hover:text-primary"
              >
                {a.name} <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
