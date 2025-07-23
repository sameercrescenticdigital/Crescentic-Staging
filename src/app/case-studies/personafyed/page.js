import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import LongSection3 from "@/app/components/case-study-3/long-section3/longsection3";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import CenterSection from "@/app/components/case-study-3/center-section3/centersection3";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: "Personafyed Event Tech Website Boosts UX and Leads",
  description:
    "Discover how Personafyed’s custom site improved engagement, speed and conversions with interactive design and strong B2B and B2C lead tools.",
};

export default function CasestudyPage() {
  return (
    <>
      <HeroCaseBanner
        title="Personafyed"
        subtitle="Case Study"
        industry="Industry: Event Technology / SaaS"
        description="Building a High-Performance Custom Website for Personafyed’s
                Event Tech Platform."
        imageSrc="/imgs/case-study/personafyed-img.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <LongSection3 />
      <OrangeBar2 />
      <CenterSection />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
