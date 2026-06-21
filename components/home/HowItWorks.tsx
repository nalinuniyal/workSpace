"use client";

import { motion } from "framer-motion";
import { ClipboardList, Search, CalendarCheck, Building2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Share Your Requirement",
    description: "Tell us your team size, budget, preferred area, and move-in timeline through a quick 2-minute form.",
  },
  {
    icon: Search,
    title: "We Shortlist Options",
    description: "Our team compares verified partners across Jaipur and curates 3-5 options that genuinely fit your needs.",
  },
  {
    icon: CalendarCheck,
    title: "Visit & Compare",
    description: "We coordinate site visits at your convenience, and help you compare pricing, terms, and amenities side by side.",
  },
  {
    icon: Building2,
    title: "Move In",
    description: "Once you've decided, we assist with documentation and onboarding so your team can move in smoothly.",
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container">
        <SectionHeading
          eyebrow="Process"
          title="How It Works"
          description="A genuine sequence — each step builds on the one before it, from your first message to move-in day."
        />
        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden="true"
          />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-glass-lg">
                <step.icon className="h-6 w-6" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-background text-xs font-bold text-primary ring-2 ring-primary/30">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
