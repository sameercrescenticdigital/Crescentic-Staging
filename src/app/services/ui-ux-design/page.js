export const metadata = {
  title: " UI/UX Design Services | Crescentic Digital",
  description:
    " Human-centered UI/UX design focused on usability, engagement, and conversions. Wireframes, prototyping, interfaces & more.",
  keywords: ["UI design", "UX research", "product design", "UX audit"],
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
        heading="UI/UX Design That Drives Sales"
        paragraph="We create high-converting UI/UX designs for apps, websites, and software, trusted by Fortune 500s and certified professionals."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-16-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our UI/UX Design Services"
        paragraph="Our UI/UX design services provide digital experiences that are easy to use, captivating and simple.  Our goal is to create designs that not only look fantastic but also turn visitors into loyal consumers."
        imageSrc="/imgs/services/img-16-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/ui-ux/icon-1-1.png",
            title: "User Research & Analysis",
            description:
              "We begin by comprehending the requirements and habits of your users, then use research techniques such as tests and interviews to get accurate information that directs the development of successful designs.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-2.png",
            title: "Wireframing & Prototyping",
            description:
              "Before implementing your design, we produce wireframes and prototypes to show its functionality and structure. This saves time, helps to spot any problems and guarantees a flawless user experience.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-3.png",
            title: "Information Architecture Design",
            description:
              "We provide simple navigation and an easy user experience by arranging your material in a logical and understandable manner.  This design improves the user experience overall by making it easier for consumers to discover what they need fast.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-4.png",
            title: "User Flow Mapping",
            description:
              "We create user flows to make sure visitors can move around your website or application with ease, following a straightforward and understandable route at each stage.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-5.png",
            title: "Interactive Prototypes",
            description:
              "We create responsive and interactive prototypes and microinteractions that provide users immediate feedback, enhancing user experience and promoting trust and product pleasure.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-6.png",
            title: "Mobile & Responsive Design",
            description:
              "We provide mobile-friendly designs that provide a seamless, consistent experience on all platforms and screen sizes, guaranteeing that people will love your product.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for UI/UX Design Services?"
        paragraph="Our skilled group of UI/UX designers collaborates with top companies to provide stunning, useful designs that increase conversions.  Our goal is to provide interfaces that are impactful, easy to use and have shown outcomes."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-72.png",
            title: "Proven Track Record of 100+ Projects",
            description:
              "We have successfully completed more than 100 UI/UX projects for companies of all sizes, from startups to major corporations, guaranteeing web, mobile and SaaS designs that meet industry standards.",
          },
          {
            image: "/imgs/circle/circle-icon-73.png",
            title: "Agile Design Sprints for Quick Delivery",
            description:
              "We can swiftly create user-tested prototypes with our continuous design methodology, which accelerates the design cycle and guarantees that your product is prepared for production in a flash.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-74.png",
            title: "ISO-Certified Design Processes for Quality",
            description:
              "We adhere to ISO-certified methods to guarantee that our designs satisfy the highest standards for quality, consistency and security, producing a dependable, well-executed product that goes above and beyond your expectations.",
          },
          {
            image: "/imgs/circle/circle-icon-75.png",
            title: "Clear Communication & Regular Updates",
            description:
              "Through open communication, thorough updates, stakeholder reviews and milestone reports, we keep you updated on the design process so you're constantly aware of and on board with the project's development.",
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
            question: "How does good User Experience (UX) help businesses?",
            answer:
              "A strong UX design that right away satisfies customers, lowers acquisition costs, and increases retention. You will experience high revenue, increased market share and an impressive ROI.",
          },
          {
            question: "What is a typical UX design process?",
            answer:
              "The UX design process varies. But we follow the simple steps that include discover, define, design, and deploy phases.",
          },
          {
            question: "What tools do you use for UX design?",
            answer:
              "We use Sketch, Figma, Adobe XD, and InVision for wireframing, prototyping, and collaboration.",
          },
          {
            question: "How long does the UX design process take?",
            answer:
              "It all relies on the complexity of the project. On average, it takes 4-8 weeks. This covers research, design iterations, and testing. Still, timelines vary.",
          },
          {
            question: "Can you redesign an existing website or app?",
            answer:
              "Yes, we specialize in redesigning existing platforms. We assess user pain points, conduct a UX audit, and improve the design.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
