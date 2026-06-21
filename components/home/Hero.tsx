"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATS = [
  { label: "Workspace partners", value: "60+" },
  { label: "Businesses placed", value: "850+" },
  { label: "Areas covered", value: "7" },
  { label: "Avg. response time", value: "<4 hrs" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-44">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
      <div className="jaali-pattern absolute inset-0 opacity-[0.4]" aria-hidden="true" />

      {/* Floating gradient orbs */}
      <motion.div
        className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute -right-24 top-48 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            Jaipur&apos;s most trusted workspace consulting platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Find Your Perfect{" "}
            <span className="text-gradient-brand">Workspace</span> in Jaipur
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Tell us your requirement once. We compare coworking spaces, private cabins, and
            managed offices across Jaipur on your behalf — and connect you directly with the
            best-fit partner, completely free.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button asChild size="lg" className="btn-glow w-full sm:w-auto">
              <Link href="/get-quote">
                Submit Your Requirement <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg" className="w-full sm:w-auto">
              <Link href="/workspace-solutions">Explore Workspace Types</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-500" /> 100% free for businesses
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" /> 7 micro-markets across Jaipur
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 4.8/5 average rating
            </span>
          </motion.div>
        </div>

        {/* Floating stats card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="glass-strong mx-auto mt-16 max-w-4xl rounded-3xl p-6 md:p-8"
        >
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                className="text-center"
              >
                <div className="font-display text-3xl font-bold text-gradient-brand md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-muted-foreground md:text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
