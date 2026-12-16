import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/ecommerce-web-development" },
  title: " Boost Conversions with Expert eCommerce Development Services",
  description:
    "Build your store with a trusted eCommerce web development partner. From web design to SEO, integrations & maintenance, we help brands launch and scale fast.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/ecommerce-web-development",
  },
  keywords: [
    "eCommerce website design",
    "platform migration",
    "headless ecommerce development",
    "eCommerce store setup ",
    "mobile optimization",
    "eCommerce seo services",
    "app integration",
    "eCommerce website maintenance",
    "eCommerce web development",
    "eCommerce web development services",
    "eCommerce development services ",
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

export default function EcommerceWebDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Boost Conversions with Expert eCommerce Development Services"
        paragraph="Build a stunning online store with eCommerce development services that deliver sleek design, smart functionality and seamless shopping experiences."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-3-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our eCommerce Web Development Services"
        paragraph="From stunning storefront design to powerful integrations and mobile optimization, our eCommerce web development services cover everything you need to launch and grow."
        imageSrc="/imgs/services/img-3-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/ecommerce/icon-1-1.png",
            title: "eCommerce Website Design",
            description:
              "Confusing layouts drive customers away. Our eCommerce website design creates mobile-first, conversion-focused storefronts with clean navigation, bold branding, and seamless user experiences that boost conversions.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-2.png",
            title: "eCommerce Platform Migration",
            description:
              "Worried about data loss during platform migration? We ensure a secure, SEO-friendly transfer from Magento, Wix, WooCommerce, and more with zero downtime, no data loss, and seamless stability.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-3.png",
            title: "Headless eCommerce Development",
            description:
              "Tired of slow, rigid storefronts? Our headless eCommerce development uses powerful frameworks like React and Vue to build fast, API-driven frontends with speed, design and scalability across all devices.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-4.png",
            title: "eCommerce Store Setup",
            description:
              "Launching an online store shouldn't be overwhelming. Our eCommerce store setup service handles everything from product uploads and payment gateways to shipping rules and backend automation, getting you ready to sell from day one.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-5.png",
            title: "eCommerce Mobile Optimization",
            description:
              "A poor mobile experience equals lost sales. We provide eCommerce mobile optimization that ensures responsive layouts, quick load times and simple navigation. This delivers a seamless shopping experience on every screen.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-4.png",
            title: "eCommerce SEO Services",
            description:
              "If your store isn’t visible, it won’t sell. Our eCommerce SEO services improve your search rankings through technical optimization, rich metadata, high-performing product pages and keyword-rich content that attracts and converts the right traffic.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-4.png",
            title: "eCommerce App Integration",
            description:
              "Tools are powerful if they work together. We offer seamless eCommerce app integration for CRMs, ERPs, payment gateways, inventory systems, and marketing tools. This streamlines your operations and boosts performance across the board.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-4.png",
            title: " eCommerce Website Maintenance",
            description:
              "Outdated stores break. Our ongoing eCommerce website maintenance keeps your site secure, bug-free, and fast through regular performance checks, security updates, backups, and proactive fixes. We ensure your store runs smoothly so you never miss a sale.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for eCommerce Web Development?"
        paragraph="Choosing the right partner for your eCommerce web development journey is crucial. At Crescentic Digital, we combine strategy, innovation and performance to build online stores that truly succeed."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-9.png",
            title: "Customized Solutions",
            description:
              "No two businesses are the same. That’s why our eCommerce development services are built around your unique goals, brand identity, and customer behavior, ensuring your store stands out and performs with purpose.",
          },
          {
            image: "/imgs/circle/circle-icon-10.png",
            title: "Mobile-Optimized Designs",
            description:
              "With mobile traffic dominating the web, our mobile optimization approach ensures your store looks and functions beautifully on every screen, driving engagement and boosting conversions from any device.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-11.png",
            title: "Strong Security",
            description:
              "We take your store’s protection seriously. From secure payment gateways to SSL encryption, our strategy ensures your site is safe, trusted and built to industry standards, backed by strong eCommerce website maintenance.",
          },
          {
            image: "/imgs/circle/circle-icon-12.png",
            title: "Proven Results in Boosting Conversions & Traffic",
            description:
              "Our track record speaks for itself. Through powerful ecommerce SEO services and strategic UX enhancements, we help brands grow organic traffic, improve engagement and turn visitors into paying customers.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="FAQs"
        faqs={[
          {
            question:
              " Can you build a custom eCommerce website tailored to my industry?",
            answer:
              " Yes! We specialize in custom eCommerce solutions as part of our comprehensive eCommerce development services, tailored to your niche, audience and brand. Every feature is crafted to align with your goals and maximize your store’s conversion performance.",
          },
          {
            question:
              " Do you support headless eCommerce development for advanced performance?",
            answer:
              "Definitely. Our headless eCommerce development uses React and cutting-edge tech to deliver ultra-fast, scalable storefronts built for brands that want more flexibility, speed, and unique user experiences.",
          },
          {
            question: " What’s included in your eCommerce store setup service?",
            answer:
              "Our eCommerce store setup includes product uploads, payment integration, shipping setup, and backend automation. We launch your store fully functional, optimized, and ready to generate revenue from day one.",
          },
          {
            question: "Can you integrate third-party apps into my store?",
            answer:
              "Absolutely. We integrate CRMs, ERPs, payment gateways, and marketing tools to enhance your store’s functionality, streamline processes, and help your business grow with less manual effort.",
          },
          {
            question: " How do you ensure my store is secure for customers?",
            answer:
              "We prioritize security across all our eCommerce development services by implementing SSL certificates, secure payment gateways, regular updates, and real-time monitoring, keeping customer data safe and building trust with every transaction.♣",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
