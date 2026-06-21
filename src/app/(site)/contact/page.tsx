import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SITE } from "@/lib/constants/nav";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the Workspace Jaipur team for questions about coworking spaces, managed offices, or your workspace requirement.",
  path: "/contact",
});

const CONTACT_DETAILS = [
  { icon: Phone, label: "Call Us", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email Us", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MapPin, label: "Visit Us", value: SITE.address, href: undefined },
  { icon: Clock, label: "Working Hours", value: "Mon - Sat, 9:30 AM - 7:00 PM", href: undefined },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
      <div className="jaali-pattern absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Talk About Your Workspace Needs"
          description="Have a question before submitting a full requirement? Reach out directly — our team typically responds within a business day."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            {CONTACT_DETAILS.map((detail) => (
              <div key={detail.label} className="glass flex items-start gap-4 rounded-2xl p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <detail.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {detail.label}
                  </p>
                  {detail.href ? (
                    <a href={detail.href} className="mt-1 block text-sm font-semibold hover:text-primary">
                      {detail.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-semibold">{detail.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
