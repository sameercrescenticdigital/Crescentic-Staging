import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import React from "react";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import GalaxySection from "@/app/components/global-components/galaxy-section/galaxysection";
import OrangeBar from "@/app/components/global-components/counter/Orangebar";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import ClientSuccessStory from "@/app/components/ai-video-production/ClientSuccessStory";
import CreativeAISolutions from "@/app/components/ai-video-production/CreativeAISolutions";
import CreativeConcepts from "@/app/components/ai-video-production/CreativeConcepts";
import AiBanner from "@/app/components/ai-video-production/AiBanner";
import TwoColumnSection from "@/app/components/global-components/two-column/twocolumn";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/ai-video-production" },
  title: "AI Video Production Services That Bring Your Brand to Life",
  description:
    "Create cinematic brand films, product commercials, and engaging social videos with AI-powered production tailored to your brand and marketing goals.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/ai-video-production",
  },
};

const page = () => {
  return (
    <div>
      <AiBanner
        title="AI Video Production Services That Bring Your Brand to Life"
        description="Create cinematic brand films, product commercials, and engaging social videos with AI-powered production tailored to your brand and marketing goals."
        ctaText1="Start Your AI Video Project"
        ctaText2="Explore Our Work"
        imageSrc="/imgs/ai-video-production/play-button.svg"
        industry=""
      />
      <CreativeAISolutions />
      <CreativeConcepts />
      <ClientSuccessStory />
      <TwoColumnSection
        heading="Why Brands Choose Our AI Video Services"
        paragraph="We combine creative expertise with the power of AI to deliver high-quality videos that make an impact."
        imageSrc="/imgs/ai-video-production/ai-video-services.webp"
        imageAlt="Futuristic AI robot in a digital production studio"
        backgroundImage="/imgs/ai-video-production/two-column-ai-bg.webp"
        textColor="white"
        cards={[
          {
            image: "/imgs/ai-video-production/creative-quality.svg",
            title: "Creative Quality",
            description:
              "Brand-focused storytelling, visual direction, and polished commercial aesthetics.",
          },
          {
            image: "/imgs/ai-video-production/production.svg",
            title: "Flexible Production",
            description:
              "Create multiple concepts and creative variations for different campaigns.",
          },
          {
            image: "/imgs/ai-video-production/marketing.svg",
            title: "Marketing-Focused Content",
            description:
              "Align video concepts with your audience, platforms, and campaign objectives.",
          },
          {
            image: "/imgs/ai-video-production/platform.svg",
            title: "Multi-Platform Deliverables",
            description:
              "Plan suitable aspect ratios, edits, and versions for different placements.",
          },
        ]}
      />
      <TestimonialCarousel />
      <GalaxySection />
      <OrangeBar />
      <BlogCards />
      <Contactsec />
    </div>
  );
};

export default page;
