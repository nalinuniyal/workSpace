"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants/nav";

export function ContactCTA() {
  return (
    <section className="px-4 pb-20 md:pb-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-brand p-10 text-center text-white shadow-glass-lg md:p-16"
        >
          <div className="jaali-pattern absolute inset-0 opacity-[0.15] mix-blend-overlay" aria-hidden="true" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              Ready to find your team&apos;s next workspace?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Submit your requirement today and get a curated shortlist within 24 hours —
              completely free, with no obligation.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" variant="glass" className="w-full bg-white/15 text-white hover:bg-white/25 sm:w-auto">
                <Link href="/get-quote">
                  Submit Your Requirement <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white"
              >
                <PhoneCall className="h-4 w-4" /> Or call us at {SITE.phone}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
