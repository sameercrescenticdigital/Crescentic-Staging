import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import LongSection4 from "@/app/components/case-study-4/long-section4/longsection4";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import CenterSection4 from "@/app/components/case-study-4/center-section4/centersection4";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: " OLIONO Website Drives Engagement for Events & Real Estate",
  description:
    "See how OLIONO’s modern website improved UX, boosted leads and simplified content updates with responsive design and a powerful custom CMS.",
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Average session", target: 68, suffix: "+" },
    { label: "Monthly Inquiries", target: 30, suffix: "+" },
    { label: "Load Time", target: 2.5, suffix: "S" },
    { label: "Bounce Rate", target: 40, suffix: "%" },
    { label: "Boost Mobile Traffic", target: 75, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner
        title="Oliono"
        subtitle="Case Study"
        industry=" Industry: Event Management & Real Estate"
        description="Crafting a Custom Website for OLIONO to Power Event Management
                and Real Estate Services"
        imageSrc="/imgs/case-study/oliono-img.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <LongSection4 />
      <OrangeBar2 counters={customCounters} />
      <CenterSection4 />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
