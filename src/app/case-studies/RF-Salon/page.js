import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import LongSection6 from "@/app/components/case-study-6/long-section6/longsection6";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import CenterSection6 from "@/app/components/case-study-6/center-section6/centersection6";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: "R&F Salon Scales B2B Sales with Custom Magento Store",
  description:
    "Discover how R&F Salon streamlined bulk orders and tiered pricing using Magento, building a secure, scalable B2B platform for beauty professionals.",
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Faster Bulk Checkout", target: 3, suffix: "x" },
    { label: "Reduction Processing Time ", target: 40, suffix: "%" },
    { label: "Satisfaction Rating", target: 4.7 },
    { label: "Verified B2B Accounts", target: 50, suffix: "+" },
    { label: "Clients Reorder Tool", target: 70, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner
        title="RF Salon"
        subtitle="Case Study"
        industry="Industry: Beauty & Personal Care – B2B Salon Product
                Distribution"
        description="Developing a Scalable B2B Magento eCommerce Platform for RF
                Salon Professional Beauty Supply Business"
        imageSrc="/imgs/case-study/R-F-Salons-img.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <LongSection6 />
      <OrangeBar2 counters={customCounters} />
      <CenterSection6 />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
