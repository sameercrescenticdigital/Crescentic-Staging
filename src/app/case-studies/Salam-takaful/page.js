import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import LongSection from "@/app/components/case-study-1/long-section/longsection";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import CenterSection from "@/app/components/case-study-1/center-section/centersection";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: " Empowering Takaful Users with Custom Mobile Apps",
  description:
    "Discover how Salaam Takaful enhanced digital access with secure mobile apps, reducing support calls and speeding claims via real-time tracking and live chat.",
};

export default function CasestudyPage() {
  return (
    <>
      <HeroCaseBanner
        title=" Salam Takaful"
        subtitle="Case Study"
        industry="Industry: Islamic Insurance (Takaful) / Financial"
        description="Empowering Digital Insurance Access with Custom Mobile Apps for
                Salaam Takaful"
        imageSrc="/imgs/case-study/takaful.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <LongSection />
      <OrangeBar2 />
      <CenterSection />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
