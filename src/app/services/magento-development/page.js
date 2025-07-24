export const metadata = {
  title: "Certified Magento Developers | Magento 2 Custom Solutions",
  description:
    "Hire Crescentic Digital for Magento 2 migration, theme customization, B2B features, API integrations, SEO, and more",
  keywords: [
    "Magento Development Services",
    "Magento development agency",
    "Magento Upgrade Services",
    "Magento Web Design Services",
    "Certified Magento Developers",
    "Magento eCommerce Development",
    "Magento Services",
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

export default function ShopifyDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.png"
        heading="Scalable Magento Development Services That Boost Growth"
        paragraph="Maximize online success with our Magento development services designed to enhance speed, scalability and user experience."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-4-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Magento Services"
        paragraph="It's challenging to run an online store. With unique solutions, our Magento services improve sales, speed up websites and make everything simpler for users."
        imageSrc="/imgs/services/img-4-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/magento/icon-1-1.png",
            title: "Magento Custom Development",
            description:
              "Frictionless shopping boosts conversions and that’s exactly what your store needs. At Crescentic Digital, we provide Magento website development that’s secure, responsive, and tailored for scalable online growth.",
          },
          {
            image: "/imgs/services/magento/icon-1-2.png",
            title: "Magento Theme Design",
            description:
              "First impressions matter, especially in eCommerce. That’s why Crescentic Digital delivers fully custom themes through expert Magento Web Design Services that reflect your brand and drive consistent user engagement.",
          },
          {
            image: "/imgs/services/magento/icon-1-3.png",
            title: "Magento Upgrade Experts",
            description:
              "An outdated platform slows your growth. Our reliable Magento Upgrade Services enhance security, speed and performance, smoothly converting your store into a powerful and future-ready selling machine.",
          },
          {
            image: "/imgs/services/magento/icon-1-1.png",
            title: "Magento Extension Boost",
            description:
              "Unlock features your business truly needs. Our Certified Magento Developers build custom extensions that integrate smoothly and boost functionality without compromising your store’s stability.",
          },
          {
            image: "/imgs/services/magento/icon-1-5.png",
            title: "Magento Security Shield",
            description:
              "Cyber threats are real, but your store doesn’t have to be vulnerable. We provide powerful Magento Services that fortify your website with enterprise-grade protection and real-time monitoring.",
          },
          {
            image: "/imgs/services/magento/icon-1-4.png",
            title: "Magento Maintenance Care",
            description:
              "Downtime ruins revenue and reputation. Our ongoing support ensures your store stays updated, secure and running smoothly with the help of a reliable Magento development agency.",
          },
          {
            image: "/imgs/services/magento/icon-1-3.png",
            title: "Magento Speed Optimization",
            description:
              "Speed converts and every second counts. We focus on fast load times and code-level improvements through expert Magento eCommerce Development that’s built for high performance and reduced bounce rates.",
          },
          {
            image: "/imgs/services/magento/icon-1-5.png",
            title: "Magento Accessibility Compliance",
            description:
              "Being included is crucial, not optional. By using adaptive Magento development Services created for a barrier-free experience, We apply accessibility standards, making your store accessible to all users.",
          },
          {
            image: "/imgs/services/magento/icon-1-2.png",
            title: "Magento Integration Services",
            description:
              "Disconnected systems slow you down. We bridge the gap by delivering smooth Magento solutions that integrate your store with CRMs, ERPs and tools for improved automation and productivity.",
          },
          {
            image: "/imgs/services/magento/icon-1-1.png",
            title: "Magento Module Development",
            description:
              "Generic features don’t always fit your store. Crescentic Digital creates powerful, tailored solutions through its experienced Magento development agency, ensuring your custom modules enhance workflow and user experience.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Magento Website Development?"
        paragraph="
Increase revenue with our custom Magento website development designed to enhance functionality, speed and user experience.
"
        boxes={[
          {
            image: "/imgs/circle/circle-icon-13.png",
            title: "Certified Magento Developers",
            description:
              "Our team consists of Certified Magento developers with expertise in Magento, building safe, scalable and unique platforms that meet industry standards, client requests and your business goals.",
          },
          {
            image: "/imgs/circle/circle-icon-14.png",
            title: "U.S.-Based & Offshore Support",
            description:
              "We offer dependable Magento Development Services 24/7 by combining flexibility from offshore locations with U.S.-based communication. This strategy guarantees real-time upgrades, quicker delivery and affordable support for growing companies.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-15.png",
            title: "24/7 Dedicated Project Manager",
            description:
              "A professional manager is included in every Magento development project to improve communication, monitor progress and quickly solve problems, providing you with greater control and peace of mind during the whole process.",
          },
          {
            image: "/imgs/circle/circle-icon-16.png",
            title: "100% Custom Development",
            description:
              "As a reputable Magento development agency, we reject templates. We start from the beginning to make sure your website functions exactly as your clients and company want.",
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
            question:
              "What Sets Crescentic Digital Apart in Magento Website Development?",
            answer:
              "With more than eight years of proven success in Magento eCommerce Development, Crescentic Digital stands out. Our Certified Magento Developers provide complete support from launch to growth while creating safe, scalable and customized solutions that meet your goals.",
          },
          {
            question:
              "How Will You Boost My Magento Store’s Speed and Performance?",
            answer:
              "We use caching, code optimization, Core Web Vitals enhancements and CDN setup to speed up your store. By using the latest performance techniques, our Magento services guarantees quicker load times, an improved user experience and more conversions.",
          },
          {
            question:
              "Can Crescentic Digital Design a Theme That Fits My Brand Perfectly?",
            answer:
              "Of course. Custom responsive themes that enhance your brand are produced by our Magento development services. We prioritize user experience, seamless navigation and clean design to make sure your store functions seamlessly on all devices and looks fantastic.",
          },
          {
            question:
              "Can You Handle Third-Party Magento Integrations for my store?",
            answer:
              "Yes, we do. We are a reputable agency that integrates leading payment gateways, CRMs, ERPs and analytics tools. Our smooth connection guarantees an improvement in the entire consumer experience, efficiency and operation of your store.",
          },
          {
            question: "How Do You Keep My Magento Website Safe from Threats?",
            answer:
              "We protect your website using PCI-compliant protocols, firewall protection and routine audits. To protect client information and your company at all times, our Magento development services employ encryption, secure payments and two-factor authentication.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
