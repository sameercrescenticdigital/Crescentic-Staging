import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/ai-consulting-and-assessment-service" },
  title:
    "AI Consulting Services for Innovation and Growth | Crescentic Digital",
  description:
    "Accelerate success with expert AI consulting and AI strategy development services that deliver innovation, risk management, and digital transformation.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/ai-consulting-and-assessment-service",
  },
  keywords: [
    "AI consulting services ",
    "consulting services ",
    "AI consulting",
    "AI strategy development",
    "AI readiness assessment",
    "machine learning solutions",
    "AI risk management",
    "AI implementation",
    "AI technology",
    "ethical AI",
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
        heading="Effective AI Consulting Services to Drive Innovation and Growth"
        paragraph="Drive innovation and growth with our AI consulting services. We deliver smart strategies, streamlined processes, and powerful solutions that help businesses achieve lasting success."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        headingClass="typewriter-effect"
        imageSrc="/imgs/services/title-33-1.png"
        imageAlt="Custom Contact"
        reverse={true}
        useTypewriter={true}
      />
      <TwoColumnSection
        heading="Our Consulting Services"
        paragraph="From planning to deployment, our consulting services cover everything. We build scalable, ethical, and future-ready AI systems that simplify operations, empower businesses, and deliver measurable growth with long-term value."
        imageSrc="/imgs/services/img-33-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/ai-consultation/icon-1-1.png",
            title: "AI Strategy Development",
            description:
              "Great ideas need the right direction. With our AI strategy development, we create custom roadmaps aligned with your business goals, ensuring measurable growth, innovation, and streamlined operations that scale seamlessly with your vision.",
          },
          {
            image: "/imgs/services/ai-consultation/icon-1-2.png",
            title: "AI Readiness Assessment",
            description:
              "Is your company truly prepared for AI? Our AI readiness assessment reviews data, systems, and workflows to identify gaps, providing step-by-step guidance that prepares your business for smooth and scalable adoption.",
          },
          {
            image: "/imgs/services/ai-consultation/icon-1-3.png",
            title: "Data Quality Audit",
            description:
              "Strong AI depends on reliable data. Our data quality audit ensures accuracy, consistency, and completeness, providing dependable datasets that fuel better insights, reduce errors, and drive successful outcomes for future AI initiatives.",
          },
          {
            image: "/imgs/services/ai-consultation/icon-1-4.png",
            title: "AI Implementation Roadmap",
            description:
              "Ready to bring AI into action? Our AI implementation roadmap provides step-by-step plans, timelines, and integration support, ensuring businesses adopt AI smoothly with measurable success and minimal disruption to existing systems.",
          },
          {
            image: "/imgs/services/ai-consultation/icon-1-5.png",
            title: " Machine Learning Solutions",
            description:
              "Smarter decisions start with automation. Our machine learning solutions deliver custom models that enhance predictions, boost efficiency, and streamline workflows, helping businesses stay competitive while achieving consistent results in real-world operations.",
          },
          {
            image: "/imgs/services/ai-consultation/icon-1-6.png",
            title: "AI Risk Management",
            description:
              "Trust is critical in technology. Through AI risk management, we identify, monitor, and mitigate risks while ensuring compliance, safety, and transparency, protecting your organization and promoting responsible AI adoption that builds customer confidence.",
          },
          {
            image: "/imgs/services/ai-consultation/icon-1-7.png",
            title: "AI Technology Evaluation",
            description:
              "Choosing the right tools can be overwhelming. Our AI technology evaluation helps you compare platforms, frameworks, and solutions, ensuring your choices align with business goals, scalability needs, and long-term digital growth.",
          },
          {
            image: "/imgs/services/ai-consultation/icon-1-8.png",
            title: "Ethical AI Solutions",
            description:
              "Fairness and trust matter most in innovation. With ethical AI solutions, we ensure transparent, unbiased, and responsible adoption practices that protect brand reputation, earn stakeholder trust, and support sustainable digital transformation.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading=" Why Choose Crescentic Digital for AI Consulting & Assessment?"
        paragraph="Choose our AI consulting & assessment expertise for trusted guidance, future-ready strategies, and tailored solutions. Our approach ensures businesses adopt AI confidently, balancing innovation with risk management for lasting digital transformation."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-132.png",
            title: "Proven AI Expertise",
            description:
              "With years of hands-on experience, our team combines deep knowledge with practical strategies. Companies trust our AI consulting services to deliver accurate insights, impactful solutions, and successful AI strategy development tailored to growth.",
          },
          {
            image: "/imgs/circle/circle-icon-133.png",
            title: "Tailored Business Solutions",
            description:
              "Every business is unique, and so are our solutions. We design custom strategies that match goals and challenges, using AI readiness assessment to ensure every project is adaptable, future-ready, and built for long-term success.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-134.png",
            title: "Ethical and Secure Practices",
            description:
              "Security and fairness matter most in AI. Our experts emphasize transparency, accountability, and safety by following ethical AI standards, ensuring adoption that protects data, builds trust, and maintains strong compliance without compromise.",
          },
          {
            image: "/imgs/circle/circle-icon-135.png",
            title: "Transparent Collaboration Process",
            description:
              "We believe in working together from start to finish. With clear updates, agile methods, and measurable results, our AI technology expertise and open collaboration make adoption smooth, risk-free, and results-driven for businesses.",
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
              "What industries can benefit from AI consulting services?",
            answer:
              "AI consulting services are valuable for finance, healthcare, retail, logistics, and more. By applying machine learning solutions, any business seeking automation, efficiency, or smarter decision-making can achieve growth with tailored AI strategies.",
          },
          {
            question: "How do you assess AI readiness in organizations?",
            answer:
              "We examine data, systems, and business goals before adoption. Our data quality audit ensures information is accurate and reliable, helping organizations understand their readiness and preparing them for successful AI adoption.",
          },
          {
            question: "Do you provide ongoing support after AI implementation?",
            answer:
              "Yes. Our support includes monitoring, upgrades, and training. With structured AI risk management, we keep your AI systems secure, scalable, and aligned with evolving needs, ensuring stability and business continuity after deployment.",
          },
          {
            question: "How do you ensure ethical AI practices?",
            answer:
              "We implement strict guidelines for fairness, transparency, and accountability. Through responsible AI implementation, we emphasize unbiased algorithms, security, and compliance, ensuring trustworthy adoption that protects builds long-term trust.",
          },
          {
            question: "Can you integrate AI with existing business systems?",
            answer:
              "Absolutely. Our AI consulting services include seamless integration with CRMs, ERPs, and other platforms, ensuring smooth workflows, minimal disruption, and enhanced efficiency that helps businesses achieve better results with confidence.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
