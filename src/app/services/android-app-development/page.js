export const metadata = {
  title: " Android App Development Services | Kotlin & Java Experts",
  description:
    "Get secure, high-performance Android apps tailored to your business goals. Native development with Kotlin/Java.",
  keywords: [
    "Android App Development",
    " Android App Development Agency",
    " Custom android app development services",
    "Android App Development Services",
    "Mobile App Development ",
    "Android App Development Company",
    "App Development Company",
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
        heading="Effective Android App Development Services for Growth"
        paragraph="Boost your business with our Android App Development services that deliver beautiful design, quick performance and powerful features."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-8-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Android App Development Solutions"
        paragraph="From strategy and launch to ongoing support, our Android app development delivers scalable, user-friendly apps that grow with your business while satisfying customers."
        imageSrc="/imgs/services/img-8-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/android/icon-1-1.png",
            title: "Android App Strategy",
            description:
              "Have a great idea but unsure where to begin? As a top app development company we focus on user goals, market fit and business growth. We lay a strong foundation for scalable, successful apps that stand out.",
          },
          {
            image: "/imgs/services/android/icon-1-2.png",
            title: "Android App Design",
            description:
              "Outdated or clunky UI? Our Android app development team builds sleek, intuitive layouts that feel natural to users. We ensure every screen is functional, visually appealing and simple to navigate.",
          },
          {
            image: "/imgs/services/android/icon-1-3.png",
            title: "Android App Coding",
            description:
              "Messy code can crash your app. As an experienced Android app development company, we write secure, lightweight code that performs smoothly across all Android devices, ensuring speed and stability.",
          },
          {
            image: "/imgs/services/android/icon-1-4.png",
            title: "Android App Testing",
            description:
              "Glitches hurt user trust. Every app we build is tested for compatibility, speed, responsiveness and bugs. We provide custom Android app development services, guaranteeing high performance with real-world testing before your launch.",
          },
          {
            image: "/imgs/services/android/icon-1-5.png",
            title: "Android App Integration",
            description:
              "Need your app to connect with APIs or tools? Our Android integration experts handle payment systems, analytics and third-party software, creating fast, flawless connections users can rely on through expert mobile app development.",
          },
          {
            image: "/imgs/services/android/icon-1-6.png",
            title: "Android App Deployment",
            description:
              "Launching doesn’t have to be overwhelming. As a leading Android app development company, we handle uploads, assets, descriptions and final testing to ensure a smooth, stress-free Google Play launch.",
          },
          {
            image: "/imgs/services/android/icon-1-1.png",
            title: "Android App Support",
            description:
              "Bugs and updates don’t stop after launch. Our post-launch Android app support ensures your app stays updated, secure and running at peak performance, backed by our Android app development services.",
          },
          {
            image: "/imgs/services/android/icon-1-2.png",
            title: "Android App Upgrades",
            description:
              "Apps must evolve. Whether it's new features, UI changes or compatibility upgrades, our Android app development agency ensures your app grows with your business and adapts to user needs.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital as Your Android App Development Agency?"
        paragraph="Choose Crescentic Digital for expert guidance, support and powerful Android solutions. As a trusted Android app development agency, we craft reliable, high-performance apps tailored to your business goals."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-29.png",
            title: "15+ Years of Proven Android Excellence",
            description:
              "With more than 15 years of Android app development experience, we have created successful apps for a variety of sectors, always keeping speed, user happiness and long-term flexibility in mind.",
          },
          {
            image: "/imgs/circle/circle-icon-30.png",
            title: "UX-First, Security-Driven Approach",
            description:
              "We prioritize high-level safety and user-first design as a reputable Android app development agency, ensuring that your customers have a seamless and safe experience from the first tap to the last screen.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-31.png",
            title: "Native Development (Kotlin/Java",
            description:
              "Our team provides custom Android app development services using Kotlin and Java, which guarantees complete control, seamless operation and simple interaction with Android's built-in features and device capabilities.",
          },
          {
            image: "/imgs/circle/circle-icon-32.png",
            title: "Transparent, Agile Delivery",
            description:
              "Being a trustworthy app development company, we include you at every stage. Our agile methodology guarantees quick development, truthful updates and accurate results.",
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
              "Why should I hire an agency for Android app development instead of a freelancer?",
            answer:
              "Hiring an Android app development agency guarantees speedier delivery, a knowledgeable staff, improved quality and ongoing support. Keeping your company plans and scalability in mind, agencies also manage every step of the process, from planning to testing.",
          },
          {
            question: "How long does it take to build a custom Android app?",
            answer:
              "Features and complexity determine the timeline. Advanced apps require more time than basic ones, which can take 4–6 weeks. We establish reasonable deadlines as an Android app development company and keep you informed at every stage.",
          },
          {
            question:
              "What’s included in your Android app development services?",
            answer:
              "Planning, UI/UX design, coding, testing, deployment and post-launch support are all included in our Android app development process. We offer upgrades, integrations and unique features that are suited to your sector and user requirements.",
          },
          {
            question: "Can I scale or upgrade my Android app later?",
            answer:
              "Yes, we use flexible architecture to create scalable apps. You can update technology, add features or redesign interfaces with our Android app development services whenever your company's or users' needs change.",
          },
          {
            question: "Do you offer support and maintenance after launch?",
            answer:
              "Yes. We are a reputable app development agency that offers continuous support, frequent updates, bug repairs and enhancements. Our goal is to ensure that your app remains current, secure and functions properly.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
