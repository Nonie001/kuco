import { FaqSection } from "@/components/home/faq-section";
import { FeaturedCourses } from "@/components/home/featured-courses";
import { FinalCta } from "@/components/home/final-cta";
import { HeroSection } from "@/components/home/hero-section";
import { LearningPathSection } from "@/components/home/learning-path-section";
import { BundleOffer } from "@/components/home/bundle-offer";
import { PainPointSection } from "@/components/home/pain-point-section";
import { ResultsSection } from "@/components/home/results-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyLearnFromMe } from "@/components/home/why-learn-from-me";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <PainPointSection />
        <FeaturedCourses />
        <LearningPathSection />
        <WhyLearnFromMe />
        <ResultsSection />
        <TestimonialsSection />
        <BundleOffer />
        <FaqSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
