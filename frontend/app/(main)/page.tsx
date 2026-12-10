import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TreatmentsGrid } from "@/components/home/TreatmentsGrid";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { GoogleReviewsCarousel } from "@/components/reviews/GoogleReviewsCarousel";
import { BlogSection } from "@/components/home/BlogSection";
import { BeforeAfterGallery } from "@/components/gallery/BeforeAfterGallery";
import { CTASection } from "@/components/home/CTASection";
import { HeroStatement } from "@/components/home/HeroStatement";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HeroStatement />
      <Reveal><TreatmentsGrid /></Reveal>
      <Reveal><DoctorsSection /></Reveal>
      <Reveal><WhyChooseUs /></Reveal>
      <Reveal><BeforeAfterGallery /></Reveal>
      <Reveal><GoogleReviewsCarousel /></Reveal>
      <Reveal><BlogSection /></Reveal>
      <Reveal><CTASection /></Reveal>
    </>
  );
}

