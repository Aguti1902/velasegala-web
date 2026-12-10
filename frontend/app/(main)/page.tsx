import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TreatmentsGrid } from "@/components/home/TreatmentsGrid";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { GoogleReviewsCarousel } from "@/components/reviews/GoogleReviewsCarousel";
import { BlogSection } from "@/components/home/BlogSection";
import { BeforeAfterGallery } from "@/components/gallery/BeforeAfterGallery";
import { CTASection } from "@/components/home/CTASection";
import { ParallaxGallery } from "@/components/home/ParallaxGallery";
import { BorgShowcase } from "@/components/home/BorgShowcase";
import { HeroStatement } from "@/components/home/HeroStatement";
import { TreatmentsMarquee } from "@/components/home/TreatmentsMarquee";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { PhotoStrip } from "@/components/home/PhotoStrip";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <Hero />
      <HeroStatement />
      <ParallaxGallery />
      <TreatmentsGrid />
      <TreatmentsMarquee />
      <DoctorsSection />
      <BorgShowcase />
      <WhyChooseUs />
      <PhotoStrip className="bg-[#f5f2ec]" />
      <Reveal><BeforeAfterGallery /></Reveal>
      <Reveal><GoogleReviewsCarousel /></Reveal>
      <Reveal><BlogSection /></Reveal>
      <Reveal><CTASection /></Reveal>
    </>
  );
}

