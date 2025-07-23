import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import LongSection7 from "@/app/components/case-study-7/long-section7/longsection7";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import CenterSection7 from "@/app/components/case-study-7/center-section7/centersection7";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: " AveneDerm Scales B2B Skincare Sales with Magento",
  description:
    "Learn how AveneDerm built a secure Magento store for clinics and pharmacies, enabling role-based pricing, real-time stock and fast bulk ordering.",
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Growth Within 3 Months", target: 2.5, suffix: "x" },
    { label: "Increase Order Volume ", target: 60, suffix: "%" },
    { label: "Page Load Time", target: 2.3, suffix: "s" },
    { label: "Reduced Manual Order Processing", target: 45, suffix: "%" },
    { label: "Verified Pro Accounts", target: 100, suffix: "+" },
  ];
  return (
    <>
      <HeroCaseBanner
        title=" AveneDerm’s"
        subtitle="Case Study"
        industry="Industry: Pharmaceuticals / Skincare – B2B Dermatology Products"
        description=" Developing a Scalable Magento B2B eCommerce Platform for
                AveneDerm’s Dermatology Supply Chain"
        imageSrc="/imgs/case-study/Avene-derms-img.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <LongSection7 />
      <OrangeBar2 counters={customCounters} />
      <CenterSection7 />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
