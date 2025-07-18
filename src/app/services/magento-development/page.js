export const metadata = {
  title: "Certified Magento Developers | Magento 2 Custom Solutions",
  description:
    "Hire Crescentic Digital for Magento 2 migration, theme customization, B2B features, API integrations, SEO, and more",
  keywords: [
    " Magento development",
    "Magento 2 migration",
    "Magento SEO",
    " Magento theme development",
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
        heading="Engage Audience with Magento"
        paragraph="Our Magento development company uses unique development, platform migration, optimization, API integration"
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-4-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Magento Development Services Overview"
        paragraph="Use Crescentic Digital's end-to-end development services to fully use Magento, which are made to scale, function and expand with your company."
        imageSrc="/imgs/services/img-4-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/magento/icon-1-1.png",
            title: "Magento 2 Migration",
            description:
              "Seamlessly upgrade from Magento 1 or another platform to Magento 2 with zero data loss, improved performance, and enhanced features.",
          },
          {
            image: "/imgs/services/magento/icon-1-2.png",
            title: "Custom Theme Development",
            description:
              "We design and develop unique, mobile-responsive Magento themes that reflect your brand identity and maximize user experience.",
          },
          {
            image: "/imgs/services/magento/icon-1-3.png",
            title: "Third-Party API Integrations",
            description:
              "Connect your store with ERPs, CRMs, shipping providers, payment gateways, and other third-party tools for a fully integrated workflow.",
          },
          {
            image: "/imgs/services/magento/icon-1-4.png",
            title: "Headless Magento Commerce",
            description:
              "Experience lightning-fast performance and ultimate design flexibility with headless Magento solutions powered by modern frontend technologies.",
          },
          {
            image: "/imgs/services/magento/icon-1-5.png",
            title: "B2B Magento Development",
            description:
              "We build Magento solutions tailored for complex B2B that needs bulk pricing, quote requests, multi-user accounts, and advanced inventory features.",
          },
          {
            image: "/imgs/services/magento/icon-1-4.png",
            title: "Magento Speed Optimization",
            description:
              "Improve load times and site performance with caching, code optimization, CDN setup, and Magento-specific performance tuning.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Magento Development Process"
        sectionParagraph="We start with an extensive interview to learn about your target market, specific offers, budget, technical needs and company goals.  This enables us to suggest the best growth plan."
        cards={[
          {
            number: "01",
            title: "Discovery & Planning",
            description:
              "Our first step is to comprehend your target market, company goals and particular needs.  This helps in the development of a unique plan that complements your goals and guarantees an easy Magento store setup.",
          },
          {
            number: "02",
            title: "Custom Design & Development",
            description:
              "Our team develops a unique look that is suited to your audience and brand.  We guarantee that the design is user-friendly and responsive, giving customers the best possible shopping experience on all devices.",
          },
          {
            number: "03",
            title: "Magento Platform Setup",
            description:
              "We set up product categories, payment methods, delivery options and other aspects of the Magento platform to meet your company's demands.  This guarantees a strong basis for the functioning of your online store.",
          },
          {
            number: "04",
            title: "Integration with Third-Party",
            description:
              "Our integration of crucial third-party systems, including marketing tools, CRM and ERP, guarantees smooth data flow and operation.  This boosts productivity as well as the general performance and administration of your shop.",
          },
          {
            number: "05",
            title: "Testing & Quality Assurance",
            description:
              "We thoroughly evaluate the website for security, performance and operation before it goes online.  Our quality control method guarantees that your Magento store functions flawlessly and offers customers an ideal experience.",
          },
          {
            number: "06",
            title: "Launch & Ongoing Support",
            description:
              "We utilize the website when it's ready and offer ongoing support.  We keep an eye on performance, address problems and provide regular updates to make sure your store stays optimized and keeps expanding.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Magento Development?"
        paragraph="Expertly built, performance-driven Magento solutions tailored for growth-focused businesses."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-13.png",
            title: "Certified Magento Developers",
            description:
              "Our team is made up of Adobe Certified Magento developers with deep experience in building robust, scalable, and secure eCommerce platforms customized to your unique business needs.",
          },
          {
            image: "/imgs/circle/circle-icon-14.png",
            title: "U.S.-Based & Offshore Support",
            description:
              "We offer the perfect balance of real-time, U.S.-based communication and cost-effective offshore development. This ensures 24/7 availability, faster delivery cycles, and global project agility.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-15.png",
            title: "24/7 Dedicated Project Manager",
            description:
              "Every project includes a dedicated project manager who serves as your single point of contact ensuring seamless communication, milestone tracking, and rapid issue resolution around the clock.",
          },
          {
            image: "/imgs/circle/circle-icon-16.png",
            title: "100% Custom Development",
            description:
              "No cookie-cutter solutions here. We build fully customized Magento stores from backend logic to frontend design, crafted to meet your exact specifications, industry standards, and user expectations.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "What is covered in your Magento development?",
            answer:
              "Magento Development covers discovery & strategic roadmap, UX/UI design and site development, API & plugin and extensions integration and performance & security testing.",
          },
          {
            question:
              "Can I migrate my current e-commerce store to Magento or migrate Magento data to other platforms?",
            answer:
              "Yes, you can transfer your current ecommerce store to Magento or Magento data to other platforms. Read this page. You will get many options on how to move the data.",
          },
          {
            question:
              "What is Magento 2, and how does it differ from the previous one?",
            answer:
              "Magento 2 is a newer, advanced version of the Magento 1.  You will experience improved performance and a better user experience in it. A more modern technology stack is used in Magento 2. There are lots of high-performing features that are not available in the older Magento 1.",
          },
          {
            question: "What is the Magento 2 current version?",
            answer:
              "The last version of Magento 2 was updated to 2.4.7 and out in April 2024.",
          },
          {
            question: "What is the future of eCommerce with Magento?",
            answer:
              "There is a bright future for those webmasters who own Magento stores. Magneto 2 includes, Progressive Web Apps (PWAs), AI push notifications, headless commerce, omnichannel retailing and much more making it an ideal for future sales.",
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
