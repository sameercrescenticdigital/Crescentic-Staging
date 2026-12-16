import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/custom-ecommerce-design-service" },
  title:
    "Drive Sales with Custom eCommerce Design Services | Crescentic Digital",
  description:
    "Enhance conversions with expert ecommerce design services and product page optimization to build engaging, user-friendly, and sales-driven online stores.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/custom-ecommerce-design-service",
  },
  keywords: [
    "ecommerce design services ",
    "ecommerce design",
    "store design ",
    "product page optimization",
    "store layouts ",
    "custom checkout",
    "mobile shopping",
    "navigation design",
    "ecommerce branding",
    "seo optimized",
    "custom ecommerce design services ",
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
        heading="Drive Sales with Custom eCommerce Design Services"
        paragraph="Drive sales with our custom ecommerce design services, creating attractive, easy-to-use, mobile-ready online stores that boost conversions, engage customers, and grow your business effortlessly."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        headingClass="typewriter-effect"
        imageSrc="/imgs/services/title-31-1.png"
        imageAlt="Custom Contact"
        reverse={true}
        useTypewriter={true}
      />
      <TwoColumnSection
        heading="Our Ecommerce Design Services"
        paragraph="From planning to launch and beyond, our ecommerce design services build easy-to-use, visually stunning, and scalable online stores that attract customers, boost sales, and grow with your business"
        imageSrc="/imgs/services/img-31-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/ecommerce-services/icon-1-1.png",
            title: "Responsive Store Design",
            description:
              "Looking for a store that works anywhere? Our store design adapts flawlessly across desktops, tablets, and mobiles, delivering a smooth, enjoyable shopping experience that keeps customers coming back for more.",
          },
          {
            image: "/imgs/services/ecommerce-services/icon-1-2.png",
            title: "High-Converting Store Layouts",
            description:
              "Want to boost clicks and sales? Our store layouts are strategically crafted to guide users, highlight products, and maximize engagement, turning casual visitors into loyal buyers effortlessly on every page.",
          },
          {
            image: "/imgs/services/ecommerce-services/icon-1-3.png",
            title: "Mobile Shopping Design",
            description:
              "Did you know most users shop on phones? Our mobile shopping solutions ensure lightning-fast load times, responsive layouts, and smooth navigation for an engaging experience that drives sales on any device.",
          },
          {
            image: "/imgs/services/ecommerce-services/icon-1-4.png",
            title: "Easy Navigation Design",
            description:
              "Can customers easily find what they need? Our navigation design crafts intuitive menus and search functions, helping shoppers explore products, compare options, and move through your store with our custom ecommerce design services.",
          },
          {
            image: "/imgs/services/ecommerce-services/icon-1-5.png",
            title: " Product Page Optimization",
            description:
              "Are your product pages converting enough? With product page optimization, we enhance images, descriptions, and layouts, ensuring clarity, speed, and visual appeal that inspires shoppers to take action immediately.",
          },
          {
            image: "/imgs/services/ecommerce-services/icon-1-6.png",
            title: "Custom Checkout Experience",
            description:
              "Frustrated by abandoned carts? Our custom checkout design creates fast, secure, and seamless payment flows, integrating popular gateways while reducing friction, so customers can complete purchases without hesitation or stress.",
          },
          {
            image: "/imgs/services/ecommerce-services/icon-1-7.png",
            title: " eCommerce Branding Strategy",
            description:
              "Want a store that truly represents your brand? Our ecommerce branding services combine colors, fonts, and layouts to create a consistent, recognizable identity that builds trust and keeps customers loyal.",
          },
          {
            image: "/imgs/services/ecommerce-services/icon-1-8.png",
            title: "SEO Optimized Structure",
            description:
              "Looking to get found online? Our seo optimized store architecture, clean code, and meta structures improve search rankings, drive organic traffic, and increase your store’s visibility to attract more potential buyers.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Ecommerce Design?"
        paragraph="Our ecommerce design expertise combines strategic planning, creative execution, and reliable support. We build visually stunning, user-friendly stores tailored to boost sales, engagement, and long-term business growth."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-124.png",
            title: "Expert Visual Merchandising",
            description:
              "We arrange products and visuals to attract attention and drive purchases. Our approach uses smart store layouts that help visitors easily find, evaluate, and buy items, boosting engagement with our custom ecommerce design services.",
          },
          {
            image: "/imgs/circle/circle-icon-125.png",
            title: "Scalable Store Architecture",
            description:
              "As your business grows, our flexible designs allow easy updates, feature additions, and redesigns. Using efficient store design, your online store expands smoothly without slowing down or frustrating customers during browsing.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-126.png",
            title: "Mobile-First Optimization",
            description:
              "We prioritize fast load times, responsive layouts, and smooth interactions. Our mobile shopping focus ensures customers enjoy effortless browsing, easy product discovery, and a seamless shopping experience on any device.",
          },
          {
            image: "/imgs/circle/circle-icon-127.png",
            title: "Data-Driven Design Decisions",
            description:
              "We analyze user behavior and insights to improve layouts, features, and workflows. With seo optimized strategies, your store attracts organic traffic, retains visitors, and maximizes conversions effectively over time.",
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
              "What are custom ecommerce design services?",
            answer:
              "Custom ecommerce design services create online stores tailored to your brand, including responsive layouts, smooth checkout, and unique features that improve sales, customer experience, and long-term business growth.",
          },
          {
            question:
              "How long does it take to design a custom ecommerce store?",
            answer:
              "Timelines vary by complexity. Simple stores take 3–4 weeks, while feature-rich stores may take 6–8 weeks. We ensure timely updates and proper product page optimization for maximum conversions throughout development.",
          },
          {
            question:
              "Can I update my ecommerce store after launch?",
            answer:
              "Yes! Our stores are built for scalability, allowing easy addition of products, new features, or redesigns. You can even improve your custom checkout to adapt to evolving business needs.",
          },
          {
            question:
              "Do you optimize stores for mobile devices?",
            answer:
              "Absolutely. Every store we design features smooth navigation design, fast loading, and responsive layouts, providing a seamless, mobile-friendly shopping experience across all smartphones and tablets.",
          },
          {
            question:
              "Do you provide support and maintenance?",
            answer:
              "Yes. We provide ongoing updates, bug fixes, and performance improvements. Our support ensures your store maintains strong ecommerce branding, stays secure, and functions perfectly for long-term success.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
