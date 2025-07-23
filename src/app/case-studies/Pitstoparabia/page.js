import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import LongSection5 from "@/app/components/case-study-5/long-section5/longsection5";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import CenterSection5 from "@/app/components/case-study-5/center-section5/centersection5";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: " PitStopArabia Magento Store Scales Tire Sales in UAE",
  description:
    "See how PitStopArabia built a fast, flexible Magento store with real-time inventory, smart filters and multi-vendor support to boost tire sales and trust.",
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Load Time", target: 3, suffix: "s" },
    { label: "Reduction  Support Queries", target: 50, suffix: "%" },
    { label: "Satisfaction Rating", target: 4.6 },
    { label: "Multi-location Booking", target: 65, suffix: "%" },
    { label: "Boost Mobile Traffic", target: 80, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner
        title="PitStopArabia’s"
        subtitle="Case Study"
        industry="Industry: Automotive – Tire Retail & Services"
        description="   Revamping PitStopArabia’s Online Tire Marketplace with Scalable
                Magento eCommerce Development"
        imageSrc="/imgs/case-study/Pitstoparabia-img.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <LongSection5 />
      <OrangeBar2 counters={customCounters} />
      <CenterSection5 />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
