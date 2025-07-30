export const metadata = {
  title: " Android App Development Services | Kotlin & Java Experts",
  description:
    "Get secure, high-performance Android apps tailored to your business goals. Native development with Kotlin/Java.",
  keywords: [
    "Android App Development Services",
    " Android App Development",
    "Android App Development Agency",
    "app strategy",
    "Android app design",
    "app coding",
    "Android app testing",
    "app integration",
    "Android app deployment",
    "app support",
    "app upgrades",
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
        paragraph="Boost your business with our Android App Development services that deliver beautiful design, fast performance and powerful features."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-8-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Android App Development Solutions"
        paragraph="From strategy and launch to ongoing support, our Android app development solutions delivers scalable, user-friendly apps that grow with your business while satisfying customers."
        imageSrc="/imgs/services/img-8-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/android/icon-1-1.png",
            title: "Android App Strategy",
            description:
              "Got a brilliant idea but don’t know where to begin? Our expert app strategy services help you shape that idea into a clear roadmap. We focus on user goals, market fit, and business growth to build scalable Android apps that truly succeed.",
          },
          {
            image: "/imgs/services/android/icon-1-2.png",
            title: "Android App Design",
            description:
              "Clunky interfaces drive users away fast. Our Android app design experts craft sleek, intuitive layouts that feel effortless to navigate. Every screen is built to be visually stunning, user-friendly and optimized for conversions so your app stands out from the crowd.",
          },
          {
            image: "/imgs/services/android/icon-1-3.png",
            title: "Android App Coding",
            description:
              "Clunky interfaces drive users away fast. Our Android app design experts craft sleek, intuitive layouts that feel effortless to navigate. Every screen is built to be visually stunning, user-friendly and conversion-focused so your app stands out from the crowd.",
          },
          {
            image: "/imgs/services/android/icon-1-4.png",
            title: "Android App Coding",
            description:
              "Performance depends on clean code. Our developers perform secure, lightweight app coding that runs smoothly across all Android devices. This results in a fast, reliable app experience that keeps users engaged and satisfied.",
          },
          {
            image: "/imgs/services/android/icon-1-5.png",
            title: "Android App Testing",
            description:
              "Glitches and bugs hurt your reputation. With our thorough Android app testing, we check your app for speed, responsiveness and compatibility. Real-world simulations ensure everything works flawlessly before launch.",
          },
          {
            image: "/imgs/services/android/icon-1-6.png",
            title: "Android App Integration",
            description:
              "Need seamless connections with APIs, payment systems or analytics tools? Our app integration services ensure everything works together perfectly. This gives users a smooth experience and boosts your app’s capabilities.",
          },
          {
            image: "/imgs/services/android/icon-1-1.png",
            title: "Android App Deployment",
            description:
              "Launching on Google Play doesn’t have to be stressful. Our Android app deployment team handles every detail from assets and descriptions to final testing. We make sure your release is smooth and hassle-free.",
          },
          {
            image: "/imgs/services/android/icon-1-3.png",
            title: "Android App Support",
            description:
              "Success doesn’t stop at launch. Our ongoing app support keeps your app updated, secure and performing at its best. Whether it's fixing bugs or pushing updates, we’ve got you covered every step of the way.",
          },
          {
            image: "/imgs/services/android/icon-1-5.png",
            title: "Android App Upgrades",
            description:
              "As your business evolves, so should your app. We deliver impactful app upgrades that include new features, refreshed UI, and improved compatibility to keep your app aligned with user expectations and tech trends.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital as Your Android App Development Agency?"
        paragraph="Choose Crescentic Digital for expert guidance, support and powerful Android solutions. As a trusted Android app development agency, we craft reliable, high-performance apps tailored to your business goals."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-29.png",
            title: "15+ Years of Proven Android Excellence",
            description:
              "With over 15 years of delivering Android app development services, we’ve built high-performing apps across industries. Our focus on speed, user satisfaction, and long-term flexibility ensures every app stands the test of time.",
          },
          {
            image: "/imgs/circle/circle-icon-30.png",
            title: "UX-First, Security-Driven Approach",
            description:
              "A strong app strategy starts with understanding your users. As a trusted Android development agency, we design experiences that prioritize security and usability from the first tap to the final screen.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-31.png",
            title: "Native Development (Kotlin/Java",
            description:
              "We bring your ideas to life through clean, efficient app coding using Kotlin and Java. This gives your Android app complete control, seamless performance, and full access to native features and device capabilities.",
          },
          {
            image: "/imgs/circle/circle-icon-32.png",
            title: "Transparent, Agile Delivery",
            description:
              "From planning to launch, our app support process keeps you involved at every step. With our agile approach, you get real-time updates, faster delivery, and continuous improvements that keep your app running smoothly.",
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
              "Choosing professional Android app development services means you get a full team of experts handling your project with care, speed, and precision. From planning to testing, agencies ensure your app meets business goals and scales with your growth.",
          },
          {
            question: "How long does it take to build a custom Android app?",
            answer:
              "Timelines depend on the app’s features and complexity. A basic app may take 4–6 weeks, while more complex builds can take longer. As experts in Android app design, we plan realistic deadlines and keep your vision at the center throughout development.",
          },
          {
            question:
              "What’s included in your Android app development services?",
            answer:
              "Our process covers everything from strategy and UI/UX to coding, Android app testing, deployment, and ongoing support. We also offer tailored integrations and enhancements to keep your app stable, user-friendly, and primed for success in your niche.",
          },
          {
            question: "Can I scale or upgrade my Android app later?",
            answer:
              "Absolutely. Our apps are built with flexibility in mind. Whether it’s feature updates, UI improvements, or performance boosts, our app upgrades ensure your product keeps up with changing user expectations and evolving business needs.",
          },
          {
            question: "Do you offer support and maintenance after launch?",
            answer:
              "Yes, post-launch success is just as important. From bug fixes to enhancements and app integration, we provide continuous support so your app remains secure, compatible, and fully optimized for long-term performance.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
