import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import LongSection8 from "@/app/components/case-study-8/long-section8/longsection8";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import CenterSection8 from "@/app/components/case-study-8/center-section8/centersection8";

export const metadata = {
  title: " Healthy Choices Case-Study",
  description: "Discover how healthy choices has been created with",
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Growth Within 3 Months", target: 2.5, suffix: "x" },
    { label: "Increase Order Volume", target: 60, suffix: "%" },
    { label: "Page Load Time", target: 2.3, suffix: "s" },
    { label: "Reduced Manual Order Processing", target: 45, suffix: "%" },
    { label: "Verified Pro Accounts", target: 100, suffix: "+" },
  ];
  return (
    <>
      <HeroCaseBanner
        title="Healthy Choices"
        subtitle="Case Study"
        industry="    Industry: Health & Wellness – Ready-to-Eat Meal Prep & Delivery"
        description=" Design and Develop a Website in English and Arabic and Mobile
                Application with proper UX & UI Design."
        imageSrc="/imgs/case-study/healthy-choices-title.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <LongSection8 />
      <OrangeBar2 counters={customCounters} />
      <CenterSection8 />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
