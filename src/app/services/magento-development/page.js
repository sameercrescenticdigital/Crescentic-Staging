export const metadata = {
  title: "Scalable Magento Development Services That Boost Growth",
  description:
    "Boost your store with expert Magento Services. As a certified Magento agency, we improve speed, UX, and sales with custom solutions that grow your business.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/magento-development",
  },
  keywords: [
    "Magento Services",
    "magento website development",
    "magento custom development",
    "magento theme design",
    "magento upgrade",
    "Magento Extension Development",
    "magento security",
    "magento maintenance",
    "magento speed optimization",
    "magento integration",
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

export default function MagentoDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Scalable Magento Development Services That Boost Growth"
        paragraph="Maximize your online success with Magento development services built to enhance speed, scalability and user experience."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-4-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Magento Services"
        paragraph="Running an online store isn’t easy. Our tailored Magento services boost sales, improve website speed and simplify the user experience for smoother operations and better results."
        imageSrc="/imgs/services/img-4-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/magento/icon-1-1.png",
            title: "Magento Custom Development",
            description:
              "A smooth shopping experience is key to conversions. Our Magento custom development services are designed to build secure, responsive and scalable online stores tailored to grow with your business.",
          },
          {
            image: "/imgs/services/magento/icon-1-2.png",
            title: "Magento Theme Design",
            description:
              "Your storefront sets the tone. With expert Magento theme design, we craft visually striking, fully customized themes that capture your brand’s essence and keep users engaged across every device.",
          },
          {
            image: "/imgs/services/magento/icon-1-3.png",
            title: "Magento Upgrade",
            description:
              "Outdated stores lose trust and traffic. Our Magento upgrade solutions enhance speed, security, and performance by migrating your store to the latest version with zero disruptions and maximum future-readiness.",
          },
          {
            image: "/imgs/services/magento/icon-1-1.png",
            title: "Magento Extension Development",
            description:
              "Don’t settle for generic tools. Through our Magento Extension Development services, we create custom features that fit your operations perfectly, seamlessly integrated to boost functionality and store performance.",
          },
          {
            image: "/imgs/services/magento/icon-1-5.png",
            title: "Magento Security",
            description:
              "Cyber threats can cripple your business. Our Magento security services provide real-time threat monitoring, SSL setup and firewalls to keep your store safe, stable, and trusted by your customers.",
          },
          {
            image: "/imgs/services/magento/icon-1-4.png",
            title: " Magento Maintenance",
            description:
              "Bugs, downtime and outdated features hurt sales. Our proactive Magento maintenance ensures your store runs smoothly with regular updates, technical support, and quick fixes tailored to your store’s needs.",
          },
          {
            image: "/imgs/services/magento/icon-1-3.png",
            title: "Magento Speed Optimization",
            description:
              "Every second your store delays, customers drop off. Our Magento speed optimization team improves load times, compresses assets, and enhances code performance to reduce bounce rates and increase conversions.",
          },
          {
            image: "/imgs/services/magento/icon-1-5.png",
            title: "Magento Integration Services",
            description:
              "Disconnected tools slow operations. Our Magento integration solutions connect your store with ERPs, CRMs, and other systems, streamlining automation, syncing data and empowering seamless business growth.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading=" Why Choose Crescentic Digital for Magento Website Development?"
        paragraph="
Increase revenue with our custom Magento website development designed to enhance functionality, speed and user experience.

"
        boxes={[
          {
            image: "/imgs/circle/circle-icon-13.png",
            title: "Certified Magento Developers",
            description:
              "Our certified experts deliver top-tier Magento Development Services built for scalability, performance and flexibility. From planning to launch, we ensure your store meets modern standards and exceeds your business expectations.",
          },
          {
            image: "/imgs/circle/circle-icon-14.png",
            title: "U.S.-Based & Offshore Support",
            description:
              "Need 24/7 support without compromising quality? Our Magento custom development team combines offshore efficiency with U.S.-based communication to deliver flexible, cost-effective service that never sacrifices performance or reliability.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-15.png",
            title: "24/7 Dedicated Project Manager",
            description:
              "Every project includes a dedicated manager who monitors timelines, resolves issues and keeps communication seamless. It’s how we deliver smooth, professional Magento upgrade experiences without missed milestones or surprises.",
          },
          {
            image: "/imgs/circle/circle-icon-16.png",
            title: "100% Custom Development",
            description:
              "We never use templates. As experts in Magento theme design, we craft custom-built storefronts that reflect your brand and elevate user experience while aligning perfectly with your goals and audience.",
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
              "With eight years of proven expertise, our Magento Development Services deliver tailored, scalable solutions built from scratch by Certified Magento Developers to match your goals, boost growth, and ensure lasting success.",
          },
          {
            question:
              "How Will You Boost My Magento Store’s Speed and Performance?",
            answer:
              "We use advanced Magento speed optimization techniques like caching, lazy loading, and CDN integration to enhance performance, reduce load times, improve UX, and help your store convert faster across all devices.",
          },
          {
            question:
              "Can Crescentic Digital Design a Theme That Fits My Brand Perfectly?",
            answer:
              "Yes. Our Magento theme design service delivers stunning, responsive storefronts that reflect your brand, improve usability, and create a visually cohesive shopping experience that performs seamlessly on desktops, tablets, and mobiles.",
          },
          {
            question:
              "Can You Handle Third-Party Magento Integration for My Store?",
            answer:
              "Absolutely. Our Magento Development Services offer seamless integration solutions that connect your store with CRMs, ERPs, payment gateways, and analytics tools to automate operations, sync data, and streamline your entire customer journey.",
          },
          {
            question: " How Do You Keep My Magento Website Safe from Threats?",
            answer:
              "We apply robust Magento security practices including encryption, firewalls, PCI compliance, and two-factor authentication to defend against threats, safeguard customer data, and maintain your store’s credibility, performance, and business continuity.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
