import type { Metadata } from "next";
import { ClipboardCheck, ShieldCheck, Timer } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Submit Your Workspace Requirement",
  description:
    "Tell us about your team size, budget, and preferred location in Jaipur. Get a curated shortlist of coworking and managed office options within 24 hours — free of cost.",
  path: "/get-quote",
});

const TRUST_POINTS = [
  { icon: ShieldCheck, text: "100% free, no hidden charges" },
  { icon: Timer, text: "Response within 24 hours" },
  { icon: ClipboardCheck, text: "No obligation to proceed" },
];

interface GetQuotePageProps {
  searchParams: Promise<{ location?: string; type?: string; team?: string }>;
}

export default async function GetQuotePage({ searchParams }: GetQuotePageProps) {
  const params = await searchParams;

  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
      <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Get Started"
          title="Tell Us What You're Looking For"
          description="A two-minute form is all it takes. Our consultants will review your requirement and reach out with a curated shortlist."
        />

        <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {TRUST_POINTS.map((p) => (
            <span key={p.text} className="flex items-center gap-1.5">
              <p.icon className="h-4 w-4 text-primary" /> {p.text}
            </span>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <LeadForm
            defaultValues={{
              preferred_location: params.location || "",
              workspace_type: params.type || "",
              team_size: params.team || "",
            }}
          />
        </div>
      </div>
    </section>
  );
}
