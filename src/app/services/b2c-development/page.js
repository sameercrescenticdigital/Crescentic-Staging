import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/b2c-development" },
  title:
    "Scale Smarter with B2C eCommerce Development | Crescentic Digital",
  description:
    "Boost sales with Crescentic Digital’s B2C eCommerce solutions, web design, mobile apps, and performance optimization for scalable and engaging online growth.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/b2c-development",
  },
  keywords: [
    "B2C eCommerce development",
    "B2C services ",
    "B2C eCommerce website development",
    "B2C eCommerce solutions",
    "B2C web design ",
    "mobile eCommerce solutions",
    "omnichannel integration ",
    "performance optimization",
    "eCommerce architecture ",
    "a/b testing  ",
    "B2C eCommerce strategy",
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
        heading="Scale Smarter with Expert B2C eCommerce Development Services"
        paragraph="Take your business higher with our B2C eCommerce Development, delivering smooth performance, scalable platforms and features that fuel engagement and drive conversions."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-25-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our B2C Services"
        paragraph="Our B2C services take your digital presence further, with stunning web design to mobile eCommerce solutions & omnichannel services, delivering scalable, user-friendly platforms that delight customers and drive measurable growth."
        imageSrc="/imgs/services/img-25-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/b2c/icon-1-1.png",
            title: "B2C eCommerce Solutions",
            description:
              "Looking to grow your online store? Our B2C eCommerce solutions give you secure checkouts, flexible payments, and attractive storefronts that turn visitors into loyal customers and boost consistent sales.",
          },
          {
            image: "/imgs/services/b2c/icon-1-2.png",
            title: "Mobile eCommerce Solutions",
            description:
              "Want to win mobile shoppers? Our mobile eCommerce solutions deliver fast, secure, and easy-to-use apps that make shopping simple and enjoyable for your customers anytime, anywhere.",
          },
          {
            image: "/imgs/services/b2c/icon-1-3.png",
            title: "B2C Web Design",
            description:
              "Great first impressions matter! With our B2C web design services, we create modern, responsive websites that look stunning, engage customers, and make shopping easy across all digital devices.",
          },
          {
            image: "/imgs/services/b2c/icon-1-4.png",
            title: "Omnichannel Integration Services",
            description:
              "Why settle for disconnected experiences? With omnichannel integration, we connect your online store, apps, and physical locations, creating a smooth shopping journey that builds loyalty, trust, and repeat sales.",
          },
          {
            image: "/imgs/services/b2c/icon-1-5.png",
            title: "eCommerce Architecture Design",
            description:
              "Every successful store needs a solid foundation. Our eCommerce architecture design services build scalable platforms with structured workflows, delivering reliable performance that grows with your business seamlessly.",
          },
          {
            image: "/imgs/services/b2c/icon-1-6.png",
            title: "A/B Testing Strategies",
            description:
              "Not sure what really works? With a/b testing, we compare design, content, and features to discover what drives the best engagement, higher conversions, and long-term sales growth.",
          },
          {
            image: "/imgs/services/b2c/icon-1-7.png",
            title: "Performance Optimization Services",
            description:
              "Speed is everything in eCommerce! Our performance optimization boosts load times, security, and scalability, keeping customers engaged, reducing cart abandonment, and increasing conversions with expert B2C eCommerce Development solutions.",
          },
          {
            image: "/imgs/services/b2c/icon-1-8.png",
            title: "B2C eCommerce Strategy",
            description:
              "Success starts with the right plan! Our B2C eCommerce strategy focuses on market trends, customer behavior, and growth tactics that increase visibility, attract buyers, and maximize your ROI.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for B2C eCommerce Website Development"
        paragraph="Choose us for trusted expertise and proven strategies in B2C eCommerce website development. We craft scalable, engaging platforms that boost sales, enhance performance, and deliver exceptional customer experiences across every digital channel."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-100.png",
            title: "Growth That Scales With You",
            description:
              "Our B2C eCommerce solutions empower your business to grow steadily, with secure shopping, smooth transactions, and engaging platforms that attract customers, build loyalty, and drive long-term revenue through expert B2C eCommerce Development.",
          },
          {
            image: "/imgs/circle/circle-icon-101.png",
            title: "Designs That Truly Impress",
            description:
              "We specialize in B2C web design, crafting stunning, responsive websites that not only look beautiful but also keep customers engaged, improve conversions, and create lasting positive impressions across every device.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-102.png",
            title: "Shopping Made Simple Anywhere",
            description:
              "Through our mobile eCommerce solutions, we make online shopping effortless with fast, secure, and user-friendly apps that customers love, giving your store the power to reach buyers anytime, anywhere.",
          },
          {
            image: "/imgs/circle/circle-icon-103.png",
            title: "Experiences Customers Remember",
            description:
              "Our omnichannel integration unifies websites, apps, and offline stores, ensuring shoppers enjoy smooth, consistent journeys across every touchpoint, strengthening customer loyalty and driving repeat business with ease.",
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
              "What makes B2C website development unique compared to B2B?",
            answer:
              "B2C eCommerce development focuses on fast decisions and engaging customer experiences, unlike B2B’s bulk orders and longer cycles. Crescentic Digital ensures smooth checkouts, personalized shopping, and B2C eCommerce strategy that maximizes conversions effectively.",
          },
          {
            question:
              "How does Crescentic Digital ensure high-performing B2C web design?",
            answer:
              "We craft responsive, mobile-first websites with intuitive navigation and quick load times. Our design approach combines engaging visuals with performance optimization, guaranteeing customers enjoy smooth journeys that improve engagement, trust, and sales consistently.",
          },
          {
            question:
              "How does Crescentic Digital enhance conversion rates in B2C eCommerce?",
            answer:
              "We improve conversions using a/b testing, customer-focused design, and smart checkout optimization. This helps identify winning layouts, refine user experiences, and deliver tailored solutions that increase engagement, boost purchases, and drive measurable growth.",
          },
          {
            question:
              "What are the essential elements of successful B2C eCommerce?",
            answer:
              "Key elements include secure payments, seamless eCommerce architecture, and fast, reliable performance. Crescentic Digital designs scalable platforms that adapt to customer needs, providing smooth experiences that strengthen trust, increase sales, and grow your business.",
          },
          {
            question:
              "Do you provide scalable B2C eCommerce for growing businesses?",
            answer:
              "Absolutely! Crescentic Digital builds flexible platforms that scale with your needs. From startups to enterprises, our B2C eCommerce strategy gives growth-ready solutions, smooth integrations, and strong performance for long-term digital success.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
