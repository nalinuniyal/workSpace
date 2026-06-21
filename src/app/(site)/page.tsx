import { Hero } from "@/components/home/Hero";
import { SearchWidget } from "@/components/home/SearchWidget";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { AreasWeServe } from "@/components/home/AreasWeServe";
import { WorkspaceTypes } from "@/components/home/WorkspaceTypes";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { ContactCTA } from "@/components/home/ContactCTA";
import { faqJsonLd } from "@/lib/seo";
import { FAQS } from "@/lib/constants/faq";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }}
      />
      <Hero />
      <SearchWidget />
      <WhyChooseUs />
      <AreasWeServe />
      <WorkspaceTypes />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  );
}
