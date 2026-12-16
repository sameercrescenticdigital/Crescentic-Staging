import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/ui-ux-design" },
  title: " Power Your Digital Success with UI UX Design Services",
  description:
    " Unlock high-converting digital experiences with our expert UI/UX design services. We design smooth, user-focused designs that drive clicks, loyalty and ROI.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/ui-ux-design",
  },
  keywords: [
    "UI and UX design services",
    "UI/UX design",
    "user research",
    "UI UX design",
    "prototyping services",
    "usability testing",
    "responsive design",
    "information architecture",
    "brand consistency",
    "UI UX consulting",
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

export default function UiUxDesign() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Power Your Digital Success with UI UX Design Services"
        paragraph="Deliver unforgettable digital experiences with our UI UX Design Services that captivate users, boost traffic and turn visitors into loyal customers."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-16-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our UI and UX design services"
        paragraph="We offer UI and UX design services that cover everything from research to design, built to streamline experiences and drive consistent, high-converting digital journeys."
        imageSrc="/imgs/services/img-16-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/ui-ux/icon-1-1.png",
            title: "User Research and Analysis",
            description:
              "Most digital projects fail due to poor user understanding. Our user research services uncover real customer behaviors, pain points and motivations to ensure every design decision increases conversions.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-2.png",
            title: "Custom UI UX Design",
            description:
              "First impressions matter. With our UI UX design solutions, you get stunning, functional experiences that reflect your brand and keep users engaged through interactive, user-friendly, and conversion-focused design solutions.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-3.png",
            title: "Prototyping Services",
            description:
              "Post-development changes cost time and money. Our prototyping services help visualize ideas early, test usability, and reduce revisions through wireframes and interactive prototypes that align with your goals and user expectations.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-4.png",
            title: " Usability Testing ",
            description:
              "Poor design drives users away. With thorough usability testing, we identify friction, analyze real feedback, and optimize interactions, ensuring your website performs smoothly and keeps users coming back for more.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-5.png",
            title: "Responsive Design Services",
            description:
              "Mobile-first isn’t optional anymore. Our responsive design services ensure seamless performance on all devices with fluid layouts, fast load times, and accessible interfaces that keep users engaged wherever they browse.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-6.png",
            title: "Information Architecture",
            description:
              "Bad navigation confuses users. We build strong information architecture using logical content flow, user journey mapping, and structured layouts to ensure every visitor finds what they need with minimal effort.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-3.png",
            title: "Brand Consistency and Integration",
            description:
              "Inconsistent visuals confuse customers and weaken your brand. Our brand consistency approach brings clarity and cohesion by aligning your visual identity and messaging across every screen, building stronger recognition, deeper trust and lasting user connection.",
          },
          {
            image: "/imgs/services/ui-ux/icon-1-1.png",
            title: " UI UX Consulting and Strategy",
            description:
              "Most businesses lack direction online. Our UI UX consulting services define clear goals, audit performance, and build strategic roadmaps that improve your digital experience and maximize long-term growth and ROI.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for UI/UX Design?"
        paragraph="When it comes to UI/UX design, Crescentic Digital blends creativity with strategy to build seamless, results-driven user experiences that boost interaction and sales."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-72.png",
            title: "Proven Track Record of 100+ Projects",
            description:
              "With over 100 successful deliveries, our UI UX design services have helped startups to global brands craft intuitive digital experiences that meet user needs and exceed business goals.",
          },
          {
            image: "/imgs/circle/circle-icon-73.png",
            title: "Agile Design Sprints for Quick Delivery",
            description:
              "Our agile sprint process combines rapid execution with thorough user research, ensuring every prototype is grounded in real audience insights and refined through data, not just assumptions.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-74.png",
            title: "ISO-Certified Design Processes for Quality",
            description:
              "Following global standards, we combine ISO-certified workflows with advanced prototyping services to validate ideas early, reduce revisions, and launch digital products that perform flawlessly from day one.",
          },
          {
            image: "/imgs/circle/circle-icon-75.png",
            title: "Clear Communication & Regular Updates",
            description:
              "We provide transparent updates, reviews, and feedback loops, we integrate usability testing throughout the process to ensure every design decision enhances clarity, ease of use, and overall satisfaction.",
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
              "What makes Crescentic Digital’s UI/UX design services stand out?",
            answer:
              "Our UI UX design services blend creativity and strategy to create interfaces that drive conversions. We design with purpose, ensuring smooth navigation, strong visuals and user-focused interactions that deliver measurable results.",
          },
          {
            question:
              " How does Crescentic Digital approach the design process?",
            answer:
              "We start by understanding your brand and audience, then craft intuitive UI UX design through research, user personas, journey mapping and collaborative design to ensure a seamless, engaging and goal-driven user experience.",
          },
          {
            question:
              "Do you ensure accessibility and usability across all devices?",
            answer:
              "Yes. We implement responsive design that adapts to all screen sizes, ensuring mobile, tablet, and desktop users enjoy the same smooth, accessible experience across your entire digital platform.",
          },
          {
            question:
              "Can you improve the design of my current website or app?",
            answer:
              "Absolutely. Through detailed UI UX consulting, we audit your current platform, identify friction points, and provide practical strategies to improve user experience and overall design performance.",
          },
          {
            question:
              "How do you ensure content is well-organized and easy to navigate?",
            answer:
              "We use smart UI UX design services to organize your content with clarity and purpose, helping users navigate easily, take action faster, and enjoy a smooth, frustration-free digital experience.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
