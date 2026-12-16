import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/woocommerce-development" },
  title:
    "Transform Your Store with WooCommerce Development | Crescentic Digital",
  description:
    "Get expert woocommerce development and woocommerce website design services to build fast, secure, and scalable online stores that drive sales.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/woocommerce-development",
  },
  keywords: [
    "woocommerce development services ",
    "woocommerce services",
    "woocommerce development",
    "custom woocommerce development ",
    "woocommerce website design",
    "woocommerce theme ",
    "woocommerce plugin development",
    "payment integration",
    "woocommerce speed optimization ",
    "woocommerce migration",
    "woocommerce seo",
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
        heading="Transform Your Store with WooCommerce Development Services"
        paragraph="Upgrade your store with our WooCommerce development services delivering sleek design, fast performance, and smart features to boost sales, customer trust, and lasting business growth."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-27-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our WooCommerce Services"
        paragraph="From planning and design to integrations and optimization, our WooCommerce services create scalable, secure, and conversion-focused online stores that grow with your company and satisfy every customer’s shopping expectations."
        imageSrc="/imgs/services/img-27-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/woocommerce/icon-1-1.png",
            title: "Custom WooCommerce Development",
            description:
              "Looking to stand out in a crowded market? Our custom WooCommerce development delivers tailored solutions with unique features and advanced integrations, ensuring growth, flexibility, and seamless shopping experiences for your customers.",
          },
          {
            image: "/imgs/services/woocommerce/icon-1-2.png",
            title: "WooCommerce Website Design",
            description:
              "First impressions matter. With our WooCommerce website design services, we create visually stunning, mobile-responsive, and user-friendly stores that reflect your brand identity and encourage customers to shop with confidence.",
          },
          {
            image: "/imgs/services/woocommerce/icon-1-3.png",
            title: "WooCommerce Theme Customization",
            description:
              "Why settle for generic templates? Our experts transform any WooCommerce theme into a unique, engaging, and conversion-driven storefront that looks professional and performs smoothly across all devices.",
          },
          {
            image: "/imgs/services/woocommerce/icon-1-4.png",
            title: "WooCommerce Plugin Development",
            description:
              "Need extra features for your store? Our WooCommerce plugin development builds secure, performance-optimized plugins that expand capabilities, simplify operations, and deliver custom solutions that enhance customer experiences.",
          },
          {
            image: "/imgs/services/woocommerce/icon-1-5.png",
            title: " WooCommerce Payment Integration",
            description:
              "Seamless checkouts mean happier customers. We provide payment integration through our WooCommerce development services with PayPal, Stripe, and local solutions, ensuring secure transactions that boost conversions effectively.",
          },
          {
            image: "/imgs/services/woocommerce/icon-1-6.png",
            title: "WooCommerce Speed Optimization",
            description:
              "Slow sites lose sales. Our WooCommerce speed optimization services improve load times, streamline checkout, and reduce bounce rates, ensuring customers enjoy a fast, reliable shopping experience that drives higher conversions.",
          },
          {
            image: "/imgs/services/woocommerce/icon-1-7.png",
            title: "WooCommerce Migration Services",
            description:
              "Thinking of switching platforms? Our WooCommerce migration services transfer your store from Shopify, Magento, or OpenCart with zero data loss, preserved SEO, and smooth functionality, making transitions completely stress-free.",
          },
          {
            image: "/imgs/services/woocommerce/icon-1-8.png",
            title: "WooCommerce SEO Optimization",
            description:
              "Want more organic sales? Our WooCommerce SEO strategies optimize product pages, meta tags, and site structure, boosting your rankings, driving qualified traffic, and helping your store capture more customers.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for WooCommerce Development?"
        paragraph="Choose us for dependable WooCommerce development that focus on flexibility, scalability, and long-term success. Our expert team builds powerful eCommerce stores tailored to your industry, customers, and business growth."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-108.png",
            title: "10+ Years of WooCommerce Expertise",
            description:
              "With a decade of experience, we’ve built WooCommerce stores for diverse industries. Our custom WooCommerce development solutions prioritize performance, security, and customer satisfaction, ensuring your business thrives online with confidence.",
          },
          {
            image: "/imgs/circle/circle-icon-109.png",
            title: "Conversion-Focused Development Approach",
            description:
              "Our WooCommerce development services emphasize revenue-driven strategies. From engaging layouts to optimized checkouts, we design every feature to maximize conversions, improve retention, and deliver measurable results through expert WooCommerce SEO practices.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-110.png",
            title: "Scalable and Future-Ready Solutions",
            description:
              "We create WooCommerce stores with flexible architecture that adapts to growth. Whether adding new features, products, or integrations, our solutions evolve seamlessly with your business goals, supported by powerful WooCommerce plugin development.",
          },
          {
            image: "/imgs/circle/circle-icon-111.png",
            title: "Transparent, Client-Centered Process",
            description:
              "We involve you at every stage of WooCommerce development. Our agile, transparent approach ensures timely delivery, honest communication, and results that align perfectly with your vision and website design objectives.",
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
              "Why choose WooCommerce development over other eCommerce platforms?",
            answer:
              "WooCommerce provides unmatched flexibility, scalability, and cost-effectiveness. Our WooCommerce development services ensure your store is tailored, secure, and optimized for growth, unlike rigid, expensive alternatives that limit control and expansion.",
          },
          {
            question:
              "How long does it take to build a WooCommerce store?",
            answer:
              "Timelines depend on project complexity. Basic stores take 3–5 weeks, while advanced solutions require more time. Our WooCommerce website design team guarantees realistic deadlines and regular updates throughout the process.",
          },
          {
            question:
              "Can you migrate my existing store to WooCommerce without losing data?",
            answer:
              "Yes. Our WooCommerce migration services ensure safe data transfer, preserved SEO rankings, and functional consistency, guaranteeing your store runs smoothly with zero downtime or operational disruption.",
          },
          {
            question:
              "What’s included in your WooCommerce services?",
            answer:
              "Our services cover store setup, design, customization, WooCommerce theme development, integrations, SEO optimization, migration, and ongoing maintenance. Each solution is customized to deliver measurable growth and long-term eCommerce success.",
          },
          {
            question:
              "Do you provide support after launching a WooCommerce store?",
            answer:
              "Absolutely. Our WooCommerce development services include post-launch support, maintenance, bug fixes, upgrades, and WooCommerce speed optimization. We ensure your store stays updated, secure, and optimized for evolving business and customer needs.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
