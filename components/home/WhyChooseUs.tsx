"use client";

import { ShieldCheck, Wallet, MapPinned, Headphones, ScanSearch, Handshake } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";

const REASONS = [
  {
    icon: Wallet,
    title: "100% Free, Always",
    description: "Our consulting service costs you nothing — we're compensated by partner operators, not by you.",
  },
  {
    icon: ScanSearch,
    title: "Unbiased Comparisons",
    description: "We work with 60+ partners across Jaipur, so recommendations are based on fit, not commission incentives.",
  },
  {
    icon: MapPinned,
    title: "Deep Local Knowledge",
    description: "From C Scheme's corporate addresses to Sitapura's industrial campuses, we know every micro-market.",
  },
  {
    icon: Handshake,
    title: "Negotiation On Your Behalf",
    description: "We push for better pricing and terms by comparing multiple operators for your exact requirement.",
  },
  {
    icon: Headphones,
    title: "End-to-End Support",
    description: "From shortlisting to site visits to move-in coordination, our team stays involved at every step.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Partners Only",
    description: "Every coworking and managed office partner is vetted for facilities, compliance, and service quality.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container">
        <SectionHeading
          eyebrow="Why Workspace Jaipur"
          title="A smarter way to find office space"
          description="We replace weeks of cold-calling coworking operators with one conversation — and we do it without charging you a rupee."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, i) => (
            <GlassCard key={reason.title} delay={i * 0.06}>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white">
                <reason.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
