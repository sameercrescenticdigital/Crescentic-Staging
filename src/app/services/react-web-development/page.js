export const metadata = {
  title: "React JS Web Development Company | Crescentic Digital",
  description:
    "Scalable, fast, and secure web apps using React, Next.js, and modern JavaScript stacks. From SPAs to PWAs and full-stack builds.",
  keywords: [
    "React development services",
    "React Services",
    "React web development ",
    "React development",
    "React web development Company",
    "React for web development ",
    "Hire React web Developers",
    "React web development services",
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
        heading="Smart & Scalable React Web Development Services"
        paragraph="Our React Web Development Services deliver fast, scalable and user-friendly websites designed to support your business growth."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-7-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our React Web Development Services"
        paragraph="Whether you're launching a new idea or upgrading an existing product, our React development services make it easy to build fast, user-friendly web and apps that drive real growth."
        imageSrc="/imgs/services/img-7-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/react/icon-1-1.png",
            title: " Custom React Development",
            description:
              "Generic tools can’t scale your brand. We build custom React web apps customized to your business. They're high-performing, scalable and built for long-term growth with a stunning user experience.",
          },
          {
            image: "/imgs/services/react/icon-1-2.png",
            title: "React UI/UX Design",
            description:
              "Poor design drives users away. Our React services include intuitive, modern interfaces using Tailwind, Material-UI and Ant Design to ensure smooth navigation that converts.",
          },
          {
            image: "/imgs/services/react/icon-1-3.png",
            title: "React Migration Services",
            description:
              "Still stuck on jQuery or AngularJS? Upgrade your frontend with a seamless React web development migration. We modernize legacy codebases to boost speed, interaction and long-term performance.",
          },
          {
            image: "/imgs/services/react/icon-1-4.png",
            title: "React Native Apps",
            description:
              "Managing two codebases is costly. Build high-performing, cross-platform mobile apps with React development using React Native that deliver a native experience on both iOS and Android, all from one codebase.",
          },
          {
            image: "/imgs/services/react/icon-1-5.png",
            title: "React Speed Optimization",
            description:
              "Slow apps hurt SEO and sales. We work as a trusted React web development company and improve your app’s performance with expert optimization using code-splitting, lazy loading and tuning for better search rankings.",
          },
          {
            image: "/imgs/services/react/icon-1-6.png",
            title: "Headless React CMS",
            description:
              "Need content control with flexibility? We connect React to leading headless CMS platforms like Strapi and Sanity to deliver fast, easily updatable websites.",
          },
          {
            image: "/imgs/services/react/icon-1-1.png",
            title: "React Ecommerce Solutions",
            description:
              "Looking for a custom storefront? We develop powerful React-based ecommerce sites or PWAs integrated with Shopify, WooCommerce or headless APIs. They’re engineered for speed and conversions.",
          },
          {
            image: "/imgs/services/react/icon-1-2.png",
            title: "React Maintenance Support ",
            description:
              "Don’t leave your app unattended. Our React services offer regular updates, bug fixes, speed tuning and security upgrades to keep everything running smoothly and securely.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for React web development?"
        paragraph="Choose Crescentic Digital for dependable and quick React web development that will help you expand your company with clear code, clever design and real results."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-25.png",
            title: "100% Custom React Solutions",
            description:
              "Our React web development services involve building everything from starting using clean code and without the use of themes. Our custom solutions are made to meet your future goals and specific business needs.",
          },
          {
            image: "/imgs/circle/circle-icon-26.png",
            title: "Full-Stack Development Expertise",
            description:
              "To create excellent front-end and back-end experiences that function flawlessly together, our proficient React web development company combines React, Next.js, TypeScript and Node.js.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-27.png",
            title: "Lightning-Fast SPAs & PWAs",
            description:
              "We utilize React for web development to create progressive and single-page apps that load very quickly, feel like native apps and keep users interested with each click.",
          },
          {
            image: "/imgs/circle/circle-icon-28.png",
            title: "Cross-Platform Mobile App Development",
            description:
              "We use React Native to create iOS and Android apps, saving you time, money, and guaranteeing top performance on all platforms when you hire React web developers from our company.",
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
              "We promote expansion, clean code and user-friendly designs in our React web development services. We customize every solution as a reputable agency to meet your performance needs, expansion strategies and financial goals.",
          },
          {
            question: "How do I know if React is right for my project?",
            answer:
              "React is ideal if your project requires speed, dynamic content and an excellent user experience. We provide React development services that are optimized for responsiveness, performance and long-term device and platform flexibility.",
          },
          {
            question: "Can I build both web and mobile apps using React?",
            answer:
              "Yes, we can use a single codebase to create both mobile apps and websites with React Native and React for web development. It guarantees a consistent user experience across all platforms and saves money and time.",
          },
          {
            question: "How long does it take to complete a React project?",
            answer:
              "The size and features of your project will determine its timeline. Complex apps require more work than simple websites, which might take a few weeks. Our React web development services are effective, transparent and delivery-focused.",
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
