export const metadata = {
  title: " Flutter App Development Company | Cross-Platform Mobile Apps",
  description:
    "Create fast and beautiful cross-platform apps with Flutter. We build native-like apps with a single codebase for Android, iOS & web.",
  keywords: [
    " Flutter App Development",
    "Flutter experts",
    "Flutter App Development Agency",
    "Custom Flutter app development company",
    "Flutter App Development Company",
    "Flutter Development Services",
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
        heading="Build Powerful Apps Faster with Flutter Development Services"
        paragraph="Boost your reach and efficiency with our Flutter development services, creating fast, engaging cross-platform mobile apps that users love."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-10-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Flutter App Development Solutions"
        paragraph="Our Flutter app development team turns your idea into scalable, high-performing apps that work seamlessly on iOS and Android to support business growth."
        imageSrc="/imgs/services/img-10-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/flutter/icon-1-1.png",
            title: "Flutter Planning Strategy",
            description:
              "Unsure where to begin? Our Flutter planning strategy aligns your app vision with business goals. As a trusted Flutter App Development Company, we define target users, features, and future needs.",
          },
          {
            image: "/imgs/services/flutter/icon-1-2.png",
            title: "Flutter Interface Design",
            description:
              "A poor interface leads to bad user experience. Our Flutter experts craft sleek, responsive UIs using Flutter’s widget-based system for seamless interaction on iOS and Android, ensuring your app is clean, fast, and intuitive.",
          },
          {
            image: "/imgs/services/flutter/icon-1-3.png",
            title: "Flutter Clean Code",
            description:
              "Messy code slows performance and bugs pile up. As a Custom Flutter app development company, we write efficient, scalable Dart code that supports fast execution and cross-platform functionality without compromising on stability or security.",
          },
          {
            image: "/imgs/services/flutter/icon-1-4.png",
            title: "Flutter Quality Testing",
            description:
              "Unstable apps hurt your reputation. We conduct both automated and manual testing across devices, screen sizes and OS versions to ensure your Flutter app performs perfectly before launch.",
          },
          {
            image: "/imgs/services/flutter/icon-1-5.png",
            title: "Flutter App Integration",
            description:
              "Third-party tools improve experience, but poor integration causes errors. Through our expert Flutter Development Services, we securely integrate APIs, Firebase, Apple Pay, and more to boost functionality and ensure smooth backend communication.",
          },
          {
            image: "/imgs/services/flutter/icon-1-6.png",
            title: "Flutter App Launch",
            description:
              "Launching can be tricky. As part of our Flutter App Development process, we manage everything from app builds, store submissions, assets, descriptions, to screenshots, ensuring a polished release on both iOS and Android platforms without delays.",
          },
          {
            image: "/imgs/services/flutter/icon-1-2.png",
            title: "Flutter Ongoing Support",
            description:
              "Post-launch bugs damage user trust. Our reliable Flutter App Development Company offers ongoing support, updates and monitoring to keep your app fast, secure, and user-focused.",
          },
          {
            image: "/imgs/services/flutter/icon-1-1.png",
            title: "Flutter Feature Upgrades",
            description:
              "Apps must evolve with time. As a trusted Flutter App Development Agency, we enhance features, refine UI/UX, and boost performance to meet user demands and market trends.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital as Your Flutter App Development Agency?"
        paragraph="Crescentic Digital is a trusted Flutter App Development Agency offering future-ready solutions, clear communication and reliable service to meet user needs and business goals."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-37.png",
            title: "25+ Years of Experience",
            description:
              "With more than 25 years of combined expertise, our team is a recognized Flutter App Development Company for expanding enterprises, bringing extensive knowledge to every project and producing reliable results.",
          },
          {
            image: "/imgs/circle/circle-icon-38.png",
            title: "Innovative Digital Strategies",
            description:
              "We create clever strategies specific to your industry using the newest technology and trends. With solutions created for actual business growth, our Flutter experts help you maintain your competitive edge.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-39.png",
            title: "Client-Centric Approach",
            description:
              "Always prioritize your company goals. As a Flutter app development agency, we collaborate directly with you, respond to feedback fast and provide solutions that exactly align with your goals.",
          },
          {
            image: "/imgs/circle/circle-icon-40.png",
            title: "Results-Driven Execution",
            description:
              "We prioritize actual outcomes from planning to launch. Our unique method of Flutter app development guarantees that your app will achieve KPIs, generate ROI and add real value to your company.",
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
              " Why should I choose your Flutter App Development Agency over others?",
            answer:
              "We provide full-cycle Flutter development services, which include post-launch support, testing, integration and design. Your software stands out due to our focus on scalability, performance and user experience.",
          },
          {
            question:
              "What’s included in your custom Flutter app development process?",
            answer:
              "Everything is covered by our custom Flutter app development company, including strategy, code, app store release, UI/UX design, third-party integrations and ongoing support to ensure your success right from the beginning.",
          },
          {
            question:
              "Do you build apps that work across both Android and iOS?",
            answer:
              "Yes. Flutter enables us to develop one codebase for both platforms. Your app will function smoothly on Android and iOS devices, saving time and reducing development costs.",
          },
          {
            question:
              "Can your Flutter app development company handle enterprise-level projects?",
            answer:
              "Absolutely. We have the team and infrastructure to handle large-scale, complex projects. Our process ensures your app is scalable, high-performing, and aligned with business goals",
          },
          {
            question: "How do you ensure long-term success of Flutter apps?",
            answer:
              "We provide continuous maintenance, performance tracking, and feature upgrades. Our Flutter development services keep your app fast, secure, and in sync with evolving user and market demands.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
