import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/process-automation-services" },
  title:
    "Optimize & Scale with Robotic Process Automation | Crescentic Digital",
  description:
    "  Accelerate your business with our robotic process automation and RPA services that streamline workflows, reduce errors, and boost productivity seamlessly.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/process-automation-services",
  },
  keywords: [
    "robotic process automation services ",
    "RPA services",
    "robotic process automation",
    "workflow automation",
    "process optimization",
    "document handling",
    "sales funnel automation ",
    "automated hr workflows",
    "system integration ",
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
        heading="Optimize and Scale with Robotic Process Automation Services"
        paragraph="We offer Robotic Process Automation Services that eliminate bottlenecks, reduce manual effort and accelerate productivity through smart, scalable and streamlined workflow solutions."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        headingClass="typewriter-effect"
        imageSrc="/imgs/services/title-32-1.png"
        imageAlt="Custom Contact"
        reverse={true}
        useTypewriter={true}
      />
      <TwoColumnSection
        heading="Our RPA Services"
        paragraph="Unlock efficiency with our RPA services, covering everything from automation and optimization to sales and integration, reducing manual tasks and accelerating measurable business growth."
        imageSrc="/imgs/services/img-32-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/p-a-s/icon-1-1.png",
            title: " Workflow Automation Services",
            description:
              "Repetitive tasks killing productivity? Our workflow automation services design intelligent flows that speed up approvals, connect teams and simplify task management using smart, rule-based automation tools across your organization.",
          },
          {
            image: "/imgs/services/p-a-s/icon-1-2.png",
            title: " Process Optimization Services",
            description:
              "Every process has room to improve. With process optimization services, we identify friction points, organize workflows and integrate automation tools to transform slow, inefficient operations into faster, more scalable business systems",
          },
          {
            image: "/imgs/services/p-a-s/icon-1-3.png",
            title: "Instant Document Handling",
            description:
              "Free your team from paperwork delays. Our document handling solutions automate form creation, data entry, routing, and storage, boosting accuracy and efficiency across all your workflows.",
          },
          {
            image: "/imgs/services/p-a-s/icon-1-4.png",
            title: "Sales Funnel Automation",
            description:
              "Losing leads in the sales cycle? Our sales funnel automation helps your team automate CRM updates, follow-ups, and email workflows while tracking leads and boosting pipeline performance from start to close.",
          },
          {
            image: "/imgs/services/p-a-s/icon-1-5.png",
            title: " Automated HR Workflows",
            description:
              "Paper-heavy HR processes are outdated. We deliver automated HR workflows that handle onboarding, payroll entries, leave requests and employee data so your HR team can work smarter, not harder.",
          },
          {
            image: "/imgs/services/p-a-s/icon-1-6.png",
            title: "Seamless System Integration",
            description:
              "Disconnected systems slow everything down. Our system integration services sync your apps and platforms to ensure smooth, real-time data flow and collaboration across tools without relying on manual updates.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading=" Why Choose Crescentic Digital for Robotic Process Automation?"
        paragraph="We bring deep process expertise and robotic process automation to help businesses evolve faster. At Crescentic Digital, we blend strategy, tools, and tech to deliver automation aligned with your goals."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-128.png",
            title: "Proven Experience Across Industries",
            description:
              "With over 100 successful implementations, our robotic process automation services have helped startups and enterprises automate operations, improve efficiency, and scale effortlessly across industries while delivering measurable business impact.",
          },
          {
            image: "/imgs/circle/circle-icon-129.png",
            title: "Tailored Automation Strategies",
            description:
              "We craft tailored automation solutions rooted in your unique systems and business goals. Our workflow automation expertise ensures smooth, intelligent processes that drive consistency, reduce errors, and unlock scalable growth.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-130.png",
            title: "Secure and Compliant Workflows",
            description:
              "We design every automation with security and compliance in mind. Our process optimization ensures your operations remain fast, efficient and aligned with industry regulations.",
          },
          {
            image: "/imgs/circle/circle-icon-131.png",
            title: "Collaborative and Transparent Approach",
            description:
              "We work side by side with your team, offering clear communication and real-time updates. From planning to launch, our document handling solutions ensure transparency, accuracy, and seamless process execution.",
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
              "What can process automation do for my business?",
            answer:
              "Robotic Process Automation services help eliminate repetitive manual tasks, reduce human errors and improve speed across operations. It allows your team to focus on high-value work and drives consistent, scalable growth.",
          },
          {
            question:
              "Do you offer custom automation solutions?",
            answer:
              "Yes. We tailor every solution to your unique workflows. From sales funnel automation to operations, we align each process with your goals and seamlessly enhance efficiency, follow-ups, and lead conversion.",
          },
          {
            question:
              "Can you integrate with our existing tools?",
            answer:
              "Absolutely. Our system integration services connect your CRMs, ERPs, HR tools and platforms, automatically syncing data and ensuring all systems work together for smarter, seamless workflows.",
          },
          {
            question:
              "Is process automation secure?",
            answer:
              "Yes. We implement automation with compliance in mind. From secure pipelines to automated HR workflows, we protect employee data and ensure every process meets required standards without slowing down your operations.",
          },
          {
            question:
              "Will you support us after deployment?",
            answer:
              "Definitely. Our robotic process automation services include post-deployment support, performance tracking, and ongoing optimization to keep your workflows efficient, scalable, and aligned with your evolving business goals.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
