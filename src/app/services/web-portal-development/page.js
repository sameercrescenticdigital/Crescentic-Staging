export const metadata = {
  title: "Web Portal Development Company | Custom Portals for B2B & Enterprise",
  description:
    "Build secure, scalable, and user-friendly web portals tailored to your business needs. B2B, customer, and enterprise-grade solutions.",
  keywords: [
    "web portal development",
    "B2B portals",
    "enterprise portals",
    " custom portal designs",
  ],
};

import React from "react";
import ServicesBanner from "@/app/components/global-components/services-banner/servicesbanner";
import TwoColumnSection from "@/app/components/global-components/two-column/twocolumn";
import InlineBoxes from "@/app/components/global-components/inline-boxes/inlineboxes";
import CardsSection from "@/app/components/global-components/cards-section/cardssection";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import OrangeBar from "@/app/components/global-components/counter/Orangebar";
import CaseStudyBanner from "@/app/components/case-study-sec/casestudy";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export default function ShopifyDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.png"
        heading="Smart, Scalable Web Portals Development"
        paragraph="Create more intelligent web portals that are quick, adaptable and scalable to help your organization succeed.  We transform difficult needs into clear, simple platforms."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-6-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our Web Portal Development Services"
        paragraph="Our expertise lies in developing attractive and effective web portals that are customized to your company's requirements, guaranteeing smooth online interactions and peak performance."
        imageSrc="/imgs/services/img-6-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/web-portal/icon-1-1.png",
            title: "Custom Portal Solutions",
            description:
              "We offer completely unique web portals that are customized to your company's goals, guaranteeing simple navigation and increased user interaction.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-2.png",
            title: " Scalable Architecture",
            description:
              "Our web portals' scalable structures enable them to expand in accordance with your company's requirements, guaranteeing a smooth integration of new features and functionalities without sacrificing efficiency.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-3.png",
            title: "Secure Data Management",
            description:
              "We put a high priority on data security in our web portal solutions, integrating strong encryption and advanced safety measures to protect user and company data from leaks and unwanted access.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-4.png",
            title: "User-Centric Design",
            description:
              "With an emphasis on user experience, our web portals are made with user-friendly interfaces and seamless navigation to give your users a simple and entertaining platform.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-5.png",
            title: "Cross-Platform Compatibility",
            description:
              "We make sure that our online portals work on all platforms and devices so that people can access them easily from PCs, tablets and mobile phones.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-4.png",
            title: "Ongoing Support & Maintenance",
            description:
              "We offer ongoing support and upkeep to make sure your web portal functions properly. We handle updates, diagnose problems and optimize performance to maintain your portal current and working.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Web Portal Development Process"
        sectionParagraph="We combine strategic planning, technical expertise and design excellence to build high-performing WordPress portals that engage users and grow your business."
        cards={[
          {
            number: "01",
            title: "Custom WordPress Themes & Plugins",
            description:
              "We design and develop tailor-made themes and plugins that are fully aligned with your brand identity and functional needs delivering a unique, seamless experience for your users.",
          },
          {
            number: "02",
            title: "SEO-Optimized Websites",
            description:
              "All our websites follow the latest SEO best practices, including clean code, schema markup, and fast-loading pages helping your site climb search rankings and attract more organic traffic.",
          },
          {
            number: "03",
            title: "Secure, Fast-Loading Websites",
            description:
              "Speed and security are our top priorities. We implement caching, performance optimization, and advanced security measures to ensure your portal loads quickly and stays protected 24/7.",
          },
          {
            number: "04",
            title: "E-Commerce Solutions",
            description:
              "Looking to sell online? We integrate powerful WooCommerce solutions that support smooth shopping experiences, product management, secure payments, and more.",
          },
          {
            number: "05",
            title: "Responsive, Mobile-First Design",
            description:
              "Every portal we build is mobile-first, ensuring flawless functionality and visual appeal on smartphones, tablets, and desktops for a consistently great user experience.",
          },
          {
            number: "06",
            title: "Ongoing Support & Maintenance",
            description:
              "Your success doesn't end at launch. We offer continuous monitoring, regular updates, backups, and on-demand fixes to keep your WordPress portal running at peak performance.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Custom Web Development?"
        paragraph="We build high-performing eCommerce experiences that don’t just look great — they convert. Our expert team delivers scalable, optimized, and fully customized solutions across all major platforms."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-21.png",
            title: "Expertise & Experience",
            description:
              "With years of experience in WordPress development, our team has successfully delivered diverse projects across industries from simple landing pages to complex multisite ecosystems. We combine creative design with solid technical execution.",
          },
          {
            image: "/imgs/circle/circle-icon-22.png",
            title: "Tailored Solutions",
            description:
              "No two businesses are the same neither are our solutions. We craft bespoke WordPress websites tailored to your brand, goals, and functionality needs, whether you're a startup, growing business, or large enterprise.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-23.png",
            title: "SEO & Performance Focus",
            description:
              "Our WordPress sites are built with speed and visibility in mind. We follow SEO best practices, optimize page load times, and ensure your website is ready to rank and ready to convert.",
          },
          {
            image: "/imgs/circle/circle-icon-24.png",
            title: "Security & Scalability",
            description:
              "From firewall configurations to plugin management and user role controls, we build secure websites that grow with your business. Our scalable architecture ensures you're always prepared for future traffic and feature expansion.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "What includes in Web Portal Development?",
            answer:
              "Design, front-end/back-end coding, database setup, user authentication, API integration, content management, testing, deployment, and ongoing maintenance.",
          },
          {
            question: " What are the Web Portal Types?",
            answer:
              "Types include customer, employee, partner, healthcare, e-learning, government, community, e-commerce, and media portals.",
          },
          {
            question: "Difference Between a Web Portal and a Website?",
            answer:
              "Web portals are interactive, personalized, and user-login-based. Websites are mostly static, public, and provide general information.",
          },
          {
            question: "What is the Time Duration for Web Portal Development?",
            answer:
              "Simple portals take 1–2 months; medium 3–5 months; complex ones may take 6+ months.",
          },
          {
            question: " What Software Can Be Integrated in Web Portals?",
            answer:
              "CRMs, ERPs, payment gateways, email tools, chatbots, analytics, document storage, LMS, support systems, and social media APIs.",
          },
        ]}
      />
      <OrangeBar />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
