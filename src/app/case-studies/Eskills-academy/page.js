
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import CenterSection2 from "@/app/components/case-study-2/center-section2/centersection2";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import LongSection2 from "@/app/components/case-study-2/long-section2/longsection2";
import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";

export const metadata = {
  title: "  Eskills Academy Scales E-Learning with Fast, Secure Platform",
  description:
    " Discover how Eskills Academy launched a fast, secure website with lifetime course access, global enrollment and seamless video learning for all devices.",
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "User Rating", target: 4.8 },
    { label: "Course Enroll", target: 60, suffix: "%" },
    { label: "Page load", target: 2, suffix: "S" },
    { label: "Improve Traffic", target: 70, suffix: "%" },
    { label: "User Retention", target: 50, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner />
      <LongSection2 />
      <OrangeBar2 counters={customCounters} />
      <CenterSection2 />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
