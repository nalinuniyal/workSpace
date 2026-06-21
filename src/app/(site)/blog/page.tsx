import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { Badge } from "@/components/ui/badge";
import { BLOG_POSTS } from "@/lib/constants/blog";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Guides, comparisons, and insights on coworking spaces, managed offices, and the Jaipur commercial real estate market.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
      <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Resources"
          title="Workspace Insights & Guides"
          description="Practical guides on choosing, comparing, and setting up workspace in Jaipur — written by our consulting team."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
              <GlassCard delay={i * 0.06} className="flex h-full flex-col">
                <Badge variant="default" className="w-fit">{post.category}</Badge>
                <h2 className="mt-4 font-display text-lg font-semibold leading-snug">{post.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {formatDate(post.date)}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Read article
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
