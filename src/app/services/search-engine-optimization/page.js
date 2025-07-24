export const metadata = {
  title: "SEO Services for B2B Brands | Crescentic Digital",
  description:
    "Transparent, algorithm-safe SEO to grow traffic and leads. Keyword research, technical audits, content, and link building.",
  keywords: [
    "SEO Consulting Services",
    "SEO development services",
    "SEO consulting agency",
    "SEO strategy development",
    "SEO audits",
    "ecommerce SEO",
    "SEO optimization",
    "SEO content strategy",
    "Link building",
    "SEO for website redesign",
    "SEO reporting",
  ],
};

import React from "react";
import ServicesBanner from "@/app/components/global-components/services-banner/servicesbanner";
import TwoColumnSection from "@/app/components/global-components/two-column/twocolumn";
import InlineBoxes from "@/app/components/global-components/inline-boxes/inlineboxes";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import OrangeBar from "@/app/components/global-components/counter/Orangebar";
import CaseStudyBanner from "@/app/components/case-study-sec/casestudy";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import Slider from "@/app/components/global-components/white-slider/slider1";
import GalaxySection from "@/app/components/global-components/galaxy-section/galaxysection";

export default function ShopifyDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.png"
        heading="Increase Sales & Revenue with Proven SEO Consulting Services"
        paragraph="Grow traffic, improve conversions and generate actual revenue growth with Crescentic Digital's successful SEO consulting services."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-11-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our SEO Development Services "
        paragraph="Crescentic Digital’s SEO Development Services boost your online visibility with strategic keyword research, on-page SEO, technical fixes and powerful link-building that drives results."
        imageSrc="/imgs/services/img-11-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/seo/icon-1-1.png",
            title: "SEO Strategy Development",
            description:
              "Struggling to climb search results? Our SEO strategy development helps you outrank competitors and drive scalable growth with targeted solutions customized to meet your unique business goals.",
          },
          {
            image: "/imgs/services/seo/icon-1-2.png",
            title: "Technical SEO Audits",
            description:
              "Uncover what’s slowing your site down. We conduct thorough technical SEO audits to fix hidden issues affecting site speed, mobile-friendliness, indexing and overall website performance.",
          },
          {
            image: "/imgs/services/seo/icon-1-4.png",
            title: "eCommerce SEO",
            description:
              "Turn clicks into customers with optimized eCommerce SEO. From product page structure to keyword targeting and site hierarchy, we help online stores attract traffic and boost conversions.",
          },
          {
            image: "/imgs/services/seo/icon-1-5.png",
            title: "Local SEO Optimization",
            description:
              "Capture attention from nearby customers. Our local SEO optimization services enhance your presence on Google Business, improve local keyword targeting and generate reviews to grow foot traffic.",
          },
          {
            image: "/imgs/services/seo/icon-1-6.png",
            title: "SEO Content Strategy ",
            description:
              "Create content that ranks and resonates with our smart SEO content strategy that aligns with search intent, using keyword mapping, content gaps and on-page SEO to boost rankings.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for SEO?"
        paragraph="We deliver proven SEO strategies backed by experience, research and transparency to help your business grow safely, sustainably, and with real, measurable results."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-49.png",
            title: "Over 10 Years of SEO Experience",
            description:
              "Our talented staff provides extensive SEO experience that produces long-lasting results for all types of businesses, having achieved success across sectors for more than 10 years.",
          },
          {
            image: "/imgs/circle/circle-icon-50.png",
            title: "Google-Compliant, Algorithm-Safe Practices",
            description:
              "We use only legal SEO techniques and follow Google-safe, algorithm-proof approaches to maintain your site's high rating and complete protection from search engine penalties.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-51.png",
            title: "Growth Strategy Backed by Research",
            description:
              "To generate targeted traffic and qualified leads, our keyword and content strategies are never based on guessing but rather on search data, user intent and analytics.",
          },
          {
            image: "/imgs/circle/circle-icon-52.png",
            title: "Track Performance, Measure Real ROI",
            description:
              "To help you always understand performance and how SEO advances your company objectives, we offer monthly updates, important analytics and insightful information.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "How long does it take to see SEO results?",
            answer:
              "Most websites begin seeing noticeable improvements within 3 to 6 months which still relies on how effective your SEO strategy is. SEO is a long-term strategy that builds consistent growth over time.",
          },
          {
            question: "Will SEO improve my website traffic?",
            answer:
              "Yes. By optimizing your site for search engines and users, SEO helps increase visibility and attract more qualified, organic traffic.",
          },
          {
            question: "Do you offer local SEO services?",
            answer:
              "Absolutely. We optimize your business for local searches, map listings, and local citations to help you connect with nearby customers effectively.",
          },
          {
            question: "Can you optimize existing content?",
            answer:
              "Yes. We audit your current content for improved clarity, verifying it fulfills the user search intent, uses the right keyword targeting, and much more, boosting rankings without starting from scratch.",
          },
          {
            question: "How do you measure SEO success?",
            answer:
              "We track keyword rankings, organic traffic, bounce rates, and conversions using analytics and monthly reports, ensuring your SEO goals are being met.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
