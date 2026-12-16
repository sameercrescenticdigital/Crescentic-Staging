import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/b2b-ecommerce-development" },
  title:
    "B2B eCommerce Development Services for Growth | Crescentic Digital",
  description:
    "Crescentic Digital delivers tailored B2B portals and powerful B2B eCommerce solutions, helping businesses streamline operations and achieve long-term growth.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/b2b-ecommerce-development",
  },
  keywords: [
    "b2b ecommerce development services",
    "b2b ecommerce services",
    "b2b ecommerce development",
    "b2b portals",
    "b2b ecommerce solutions ",
    "crm integration ",
    "supply chain automation",
    "ai powered analytics ",
    "b2b marketplace development ",
    "cloud based solutions",
  ],
};

import React from "react";
import ServicesBanner from "@/app/components/global-components/services-banner/servicesbanner";
import TwoColumnSection from "@/app/components/global-components/two-column/twocolumn";
import InlineBoxes from "@/app/components/global-components/inline-boxes/inlineboxes";
import Slider from "@/app/components/global-components/white-slider/slider1";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import OrangeBar from "@/app/components/global-components/counter/Orangebar";
import CaseStudyBanner from "@/app/components/case-study-sec/casestudy";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import GalaxySection from "@/app/components/global-components/galaxy-section/galaxysection";

export default function BigCommerceDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Effective B2B eCommerce Development Services for Growth"
        paragraph="Transform your business with our B2B eCommerce development services, delivering seamless performance, scalable solutions and features that skyrocket sales and customer experience."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-26-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our B2B eCommerce Services"
        paragraph="Take your business to the next level with our B2B eCommerce services, crafting scalable, user-friendly platforms that strengthen connections, delight customers and drive measurable growth."
        imageSrc="/imgs/services/img-26-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/b2b/icon-1-1.png",
            title: "Custom B2B Portals",
            description:
              "Streamline your operations with our B2B portals, designed to simplify workflows, boost engagement, and enhance efficiency, providing a personalized platform that grows with your business and evolving enterprise needs.",
          },
          {
            image: "/imgs/services/b2b/icon-1-2.png",
            title: "CRM Integration Services",
            description:
              "Improve client relationships instantly with our seamless CRM integration, enhancing communication, tracking customer interactions, and organizing data efficiently to help your B2B business grow stronger and smarter over time.",
          },
          {
            image: "/imgs/services/b2b/icon-1-3.png",
            title: "B2B eCommerce Solutions",
            description:
              "Want to expand your online reach effortlessly? Our B2B eCommerce solutions include bulk ordering, dynamic pricing, and secure payments, helping your business increase sales and deliver consistent customer satisfaction.",
          },
          {
            image: "/imgs/services/b2b/icon-1-4.png",
            title: "ERP System Integration",
            description:
              "Looking to simplify complex processes? Our ERP system integration connects your systems, automated workflows, and synchronizes real-time data, making your operations more efficient, transparent, and scalable across all departments.",
          },
          {
            image: "/imgs/services/b2b/icon-1-5.png",
            title: "Supply Chain Automation",
            description:
              "Boost efficiency and cut errors with supply chain automation that optimizes procurement, inventory, and logistics processes, ensuring timely deliveries and smooth operations while reducing costs across your B2B business.",
          },
          {
            image: "/imgs/services/b2b/icon-1-6.png",
            title: "B2B Marketplace Development",
            description:
              "Expand your business reach with B2B marketplace development, building secure multi-vendor platforms that connect buyers and suppliers seamlessly, simplify transactions, and enable long-term growth in your industry.",
          },
          {
            image: "/imgs/services/b2b/icon-1-7.png",
            title: "AI Powered Analytics",
            description:
              "Want smarter insights for better decisions? Our AI powered analytics, integrated with our B2B eCommerce development services, deliver deep understanding of customer behavior, sales trends, and operational performance for strategic growth.",
          },
          {
            image: "/imgs/services/b2b/icon-1-8.png",
            title: "Cloud Based Solutions",
            description:
              "Ensure seamless collaboration and secure data access with our cloud based solutions, offering scalable infrastructure for your B2B platform that enhances teamwork, reliability, and long-term business continuity.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for B2B eCommerce development"
        paragraph="Choose us for expert guidance, end-to-end support and reliable B2B eCommerce development. Our team creates platforms that enhance efficiency, drive sales and meet your business’s digital requirements."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-104.png",
            title: "15+ Years of Proven B2B Expertise",
            description:
              "With over 15 years of experience, we deliver powerful B2B portals that streamline workflows, enhance user satisfaction, and provide scalable, secure platforms designed to grow alongside your business seamlessly and efficiently.",
          },
          {
            image: "/imgs/circle/circle-icon-105.png",
            title: "User-Centric, Secure Platforms",
            description:
              "We prioritize intuitive design and advanced security in our B2B ecommerce solutions, ensuring smooth transactions, excellent user experience, and trusted operations that boost customer confidence and support long-term business growth.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-106.png",
            title: "Seamless System Integration",
            description:
              "Our expert team provides effortless CRM integration, connecting your customer data, automating communication, and simplifying workflows to strengthen client relationships while making your B2B operations smarter, faster, and more efficient overall.",
          },
          {
            image: "/imgs/circle/circle-icon-107.png",
            title: "Agile, Transparent Development",
            description:
              "We follow clear, agile processes for ERP system integration as part of our B2B eCommerce development services, keeping you informed while building robust, scalable platforms that unify operations and boost efficiency.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="What People Ask Frequently"
        faqs={[
          {
            question:
              "How can Crescentic Digital streamline my B2B supply chain operations?",
            answer:
              "Crescentic Digital enhances efficiency through supply chain automation, reducing manual work, optimizing inventory, streamlining order approvals, and ensuring smooth, timely deliveries, helping your B2B business save time, cut costs, and scale efficiently.",
          },
          {
            question:
              "Can Crescentic Digital integrate AI to improve business insights and forecasting?",
            answer:
              "Absolutely! Using AI powered analytics, Crescentic Digital provides actionable insights into customer behavior, sales trends, and demand forecasting, empowering your B2B operations to make smarter, data-driven decisions for stronger growth.",
          },
          {
            question:
              "Does Crescentic Digital build multi-vendor B2B marketplaces?",
            answer:
              "Yes! Crescentic Digital specializes in B2B marketplace development, connecting multiple buyers and suppliers seamlessly, enabling secure transactions, wider reach, simplified operations, and scalable growth tailored specifically to your industry needs.",
          },
          {
            question:
              "Can Crescentic Digital offer secure, accessible, and scalable B2B platforms?",
            answer:
              "Certainly! Our cloud based solutions provide secure, scalable infrastructure, ensuring real-time data access, enhanced collaboration, and uninterrupted operations, empowering your B2B business to grow confidently and efficiently online.",
          },
          {
            question:
              "How does Crescentic Digital customize B2B eCommerce platforms for unique business needs?",
            answer:
              "Crescentic Digital delivers tailored B2B eCommerce development services integrating supply chain automation and AI tools, ensuring scalable workflows, custom APIs, and seamless backend connections for high-volume transactions and long-term business growth.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
