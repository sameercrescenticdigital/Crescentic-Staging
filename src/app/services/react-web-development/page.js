import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/react-web-development" },
  title: "Smart & Scalable React Web Development Services",
  description:
    "Accelerate growth with our trusted React development services. Custom UI/UX, headless CMS and React Native solutions designed with clean code for real results.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/react-web-development",
  },
  keywords: [
    "React development services",
    "React web development services",
    "React web development",
    "React development",
    "ui/ux design",
    "migration services",
    "react native apps ",
    "speed optimization",
    "react headless cms",
    "react ecommerce ",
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

export default function ReactWebDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Smart & Scalable React Web Development Services"
        paragraph="Our React Web Development Services deliver fast, scalable and user-friendly websites designed to support your business growth."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-7-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our React Development Services"
        paragraph="Whether you're launching a new idea or upgrading an existing product, our React development services make it easy to build fast, user-friendly websites and apps that drive real growth."
        imageSrc="/imgs/services/img-7-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/react/icon-1-1.png",
            title: " Custom React Development",
            description:
              "Generic tools can’t scale your brand. That’s why we offer custom React development tailored to your unique business goals. Our apps are fast, scalable, and built to drive long-term success.",
          },
          {
            image: "/imgs/services/react/icon-1-2.png",
            title: "React UI/UX Design",
            description:
              "Bad design kills conversions. Our UI/UX design experts craft sleek React interfaces using Tailwind, Material-UI or Ant Design to deliver smooth, intuitive user experiences that keep users engaged.",
          },
          {
            image: "/imgs/services/react/icon-1-3.png",
            title: "React Migration Services",
            description:
              "Still using jQuery or AngularJS? Our migration services help modernize outdated codebases with seamless React transitions that boost interactivity, performance and future-readiness for your digital presence.",
          },
          {
            image: "/imgs/services/react/icon-1-4.png",
            title: "React Native Apps",
            description:
              "Why maintain two codebases? We build cross-platform React Native apps that deliver a smooth, native-like experience on iOS and Android, all from a single codebase for easier scaling.",
          },
          {
            image: "/imgs/services/react/icon-1-5.png",
            title: "React Speed Optimization",
            description:
              "Every second counts online. Our speed optimization experts fine-tune your React apps using lazy loading, code splitting and other proven techniques to enhance performance and boost SEO rankings.",
          },
          {
            image: "/imgs/services/react/icon-1-6.png",
            title: "React Headless CMS",
            description:
              "Tired of content limitations? We integrate React headless CMS platforms like Strapi and Sanity for fast, flexible sites you can update easily without compromising speed or functionality.",
          },
          {
            image: "/imgs/services/react/icon-1-1.png",
            title: "React Ecommerce Solutions",
            description:
              "Launch a custom storefront with our React ecommerce solutions. We build fast, scalable PWAs and sites powered by Shopify, WooCommerce or headless APIs, all designed to convert and grow.",
          },
          {
            image: "/imgs/services/react/icon-1-2.png",
            title: "React Maintenance Support ",
            description:
              "Apps need ongoing care. Our React development team provides regular updates, bug fixes, speed tuning and security patches to ensure your app remains fast, secure and up-to-date.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for React web development?"
        paragraph="Choose Crescentic Digital for dependable and quick React web development that will help you expand your company with clear code, clever design and real results."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-25.png",
            title: "100% Custom React Solutions",
            description:
              "Our React web development services involve building everything from scratch using clean code and without the use of themes. Our custom solutions are made to meet your future goals and specific business needs.",
          },
          {
            image: "/imgs/circle/circle-icon-26.png",
            title: "Full-Stack Development Expertise",
            description:
              "To create seamless front-end and back-end experiences, our expert React development team leverages React, Next.js, TypeScript, and Node.js. The result? Dynamic, high-performing apps built for speed, scalability, and long-term growth.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-27.png",
            title: "Lightning-Fast SPAs & PWAs",
            description:
              "We use cutting-edge speed optimization techniques with React to build single-page and progressive web apps that load in a flash, feel like native apps, and keep users engaged at every click.",
          },
          {
            image: "/imgs/circle/circle-icon-28.png",
            title: "Cross-Platform Mobile App Development",
            description:
              "Build once, run everywhere. Our developers create high-performance React Native apps for iOS and Android, saving you time and cost while delivering a seamless mobile experience users love across every platform.",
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
              "What makes your React web development different from others?",
            answer:
              "We focus on scalable solutions, clean code and user-friendly designs in our React web development services. We customize every solution as a reputable agency to meet your performance needs, expansion strategies and financial goals.",
          },
          {
            question: "How do I know if React is right for my project?",
            answer:
              "React is perfect for fast, interactive apps. Our UI/UX design experts ensure your platform is not only high-performing but also visually stunning and intuitive, creating memorable digital experiences.",
          },
          {
            question: "Can I build both web and mobile apps using React?",
            answer:
              "Yes! We use one codebase to build seamless web and mobile apps. With React headless CMS, you get real-time content control, platform consistency, faster development, and significant cost savings.",
          },
          {
            question: "How long does it take to complete a React project?",
            answer:
              "The size and features of your project will determine its timeline. Complex apps require more time than simpler websites, which might take a few weeks. Our React web development services are effective, transparent and delivery-focused.",
          },
          {
            question:
              "Why should I hire Crescentic Digital’s React developers?",
            answer:
              "Crescentic Digital's React web developers are professionals who create scalable, secure and quick applications. We work directly with you to bring your ideas to life with genuine results.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
