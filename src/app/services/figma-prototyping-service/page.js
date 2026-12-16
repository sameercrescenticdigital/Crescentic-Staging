import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/figma-prototyping-service" },
  title:
    "Launch Smarter with Figma Prototyping Services | Crescentic Digital",
  description:
    "Bring your ideas to life with expert Figma Prototyping and prototyping solutions that create interactive, clickable designs for faster & smarter launches.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/figma-prototyping-service",
  },
  keywords: [
    "prototyping services ",
    "prototyping solutions",
    "Figma Prototyping",
    "interactive prototyping",
    "micro interaction",
    "user flow",
    "mobile app prototyping",
    "design prototyping",
    "system integration ",
    "collaboration tools ",
    "high fidelity prototyping ",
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
        heading="Launch Smarter with Expert Figma Prototyping Services"
        paragraph="Want to see how your design actually works before you build? Our Figma Prototyping Services turn flat visuals into clickable, real experiences you can test, update and launch with confidence."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-29-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Prototyping Solutions"
        paragraph="Bring your ideas to life effortlessly. Our Prototyping Solutions turn concepts into interactive, functional prototypes that ensure a seamless user experience before development begins."
        imageSrc="/imgs/services/img-29-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/figma/icon-1-1.png",
            title: " Interactive Prototyping",
            description:
              "Bring your ideas to life fast. Our interactive prototyping turns static screens into clickable experiences, enabling usability testing, stakeholder alignment and quicker iterations before development begins.",
          },
          {
            image: "/imgs/services/figma/icon-1-2.png",
            title: "Micro Interaction Design",
            description:
              "Make every moment count. We design subtle yet powerful animations like hover states and tap responses. These micro interaction elements enhance UX, increase engagement, reduce bounce rates and guide user behavior.",
          },
          {
            image: "/imgs/services/figma/icon-1-3.png",
            title: "Responsive Design Prototyping",
            description:
              "Design once, impress everywhere. Our design prototyping approach adjusts perfectly to mobile, tablet and desktop screens, with thorough breakpoint testing to ensure smooth navigation, readability and user experience.",
          },
          {
            image: "/imgs/services/figma/icon-1-4.png",
            title: "Design System Integration",
            description:
              "Unify your digital identity. We ensure visual consistency by integrating colors, typography and UI elements directly into your Figma design system using libraries and tokens for scalable, branded experiences powered by system integration.",
          },
          {
            image: "/imgs/services/figma/icon-1-5.png",
            title: "User Flow Prototyping",
            description:
              "Turn confusion into clarity. Our user flow prototyping maps smooth, logical journeys that help users navigate effortlessly, cutting down on drop-offs and frustration across digital products.",
          },
          {
            image: "/imgs/services/figma/icon-1-6.png",
            title: " Mobile App Prototyping",
            description:
              "Build apps designed for intuitive tapping and seamless user interaction. From gestures to transitions, our mobile app prototyping simulates real interactions and tests usability across devices for seamless performance before launch.",
          },
          {
            image: "/imgs/services/figma/icon-1-7.png",
            title: "Handoff & Collaboration Tools",
            description:
              "No more lost in translation. We streamline the design-to-dev process using real-time collaboration tools and structured handoffs so developers ship faster with fewer revisions and clear direction.",
          },
          {
            image: "/imgs/services/figma/icon-1-8.png",
            title: "High Fidelity Prototyping",
            description:
              "See the final product before it’s built. Our high fidelity prototyping delivers polished, interactive previews with full functionality and design accuracy, ideal for testing, approvals and impressing clients or investors.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading=" Why Choose Crescentic Digital for Figma Prototyping?"
        paragraph="At Crescentic Digital,  we turn your ideas into dynamic, clickable experiences that inspire, engage and accelerate product development with Figma Prototyping, bringing your vision to life before coding begins."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-116.png",
            title: "A Design-Driven Team That Gets Product Goals",
            description:
              "We’ve built engaging prototypes for startups, SaaS tools, and enterprise platforms. Our designers understand how to structure user journeys with precision, using user flow strategies that reflect real app behavior and accelerate meaningful feedback.",
          },
          {
            image: "/imgs/circle/circle-icon-117.png",
            title: "Custom Prototypes That Fit Any Project",
            description:
              "From low-fidelity wireframes to polished demos, we design interactive experiences that match your audience and goals. Our prototyping services adapt seamlessly across platforms, keeping your vision and technology in sync.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-118.png",
            title: "Support That Keeps You Moving",
            description:
              "From brainstorming to developer handoff, our team provides hands-on support throughout your journey. We collaborate using Figma’s real-time workspace, making interactive prototyping seamless, smooth and always on track.",
          },
          {
            image: "/imgs/circle/circle-icon-119.png",
            title: " Prototypes That Reflect Your Vision Clearly",
            description:
              "Move beyond static screens. Our designs include transitions, animations, and gestures built with intuitive micro interaction techniques that give stakeholders and teams a crystal-clear preview of the final product.",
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
              "What is Figma Prototyping, and how can it benefit my project?",
            answer:
              "Prototyping lets you visualize real user interactions before development begins. Our prototyping services help reduce risks, save time, and ensure the final product fits your goals and user expectations.",
          },
          {
            question:
              "How does your Prototyping process work?",
            answer:
              "We begin with a deep understanding of your brand and audience, then create interactive Figma designs. Our design prototyping process includes constant feedback to fine-tune every detail until it feels just right.",
          },
          {
            question:
              " Can we create interactive Figma prototypes for mobile as well?",
            answer:
              "Yes! We specialize in mobile app prototyping, delivering responsive, interactive designs for all devices. You'll experience exactly how your app functions on phones and tablets well before development even begins.",
          },
          {
            question:
              "What’s the difference between a wireframe and a prototype in Figma?",
            answer:
              "Wireframes are static layouts; prototypes are interactive models. We use high fidelity prototyping in Figma with clickable paths and transitions, so you get a true feel of the user experience upfront.",
          },
          {
            question:
              "How much do your Prototyping services cost?",
            answer:
              "Costs vary based on the number of screens, complexity and level of interactivity. We assess your needs and offer a custom quote. Our work integrates smoothly with your systems using built-in collaboration tools for real-time feedback.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
