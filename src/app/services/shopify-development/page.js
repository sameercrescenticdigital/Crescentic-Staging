export const metadata = {
  title: "Shopify Development Services | Custom eCommerce Solutions",
  description:
    "Crescentic Digital offers expert Shopify development, theme customization, migration, and scalable store solutions tailored to your business.",
  keywords: [
    "Shopify development",
    "Shopify theme customization",
    "Shopify agency",
    "eCommerce development",
    " Crescentic Digital Shopify",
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
        heading="Shopify Design & Development Experts"
        paragraph="Develop, design, launch, and maintain your search-engine-optimized Shopify website for your e-commerce business with us."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-1-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our Shopify Expertise"
        paragraph="Future-proof your online store with our end-to-end Shopify development services, built to scale, convert, and perform."
        imageSrc="/imgs/services/img-1-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/icon-1-1.png",
            title: "Shopify Setup",
            description:
              "Launch a high-performing Shopify store from the ground up or revamp your existing one with seamless app integrations, custom extensions, and tailored themes. We ensure your store looks impressive and converts consistently.",
          },
          {
            image: "/imgs/services/icon-1-2.png",
            title: "Shopify Migration",
            description:
              "Effortlessly migrate your existing store to Shopify without losing data, SEO performance, or functionality. We handle every technical detail to ensure a smooth, disruption-free transition.",
          },
          {
            image: "/imgs/services/icon-1-3.png",
            title: "Shopify Theme Development",
            description:
              "We craft pixel-perfect, fully responsive Shopify themes that reflect your brand identity while focusing on speed, user experience, and conversion optimization.",
          },
          {
            image: "/imgs/services/icon-1-4.png",
            title: "Shopify Plus Development",
            description:
              "As an expert Shopify Plus partner, we deliver enterprise-grade solutions built for scale, performance, and complex business needs perfect for high-volume brands seeking advanced customization.",
          },
          {
            image: "/imgs/services/icon-1-5.png",
            title: "Shopify Upgrade & Maintenance",
            description:
              "Ensure your Shopify store runs at peak performance with our ongoing maintenance, performance audits, bug fixes, and feature updates backed by 24/7 monitoring and support.",
          },
          {
            image: "/imgs/services/icon-1-4.png",
            title: "Shopify SEO",
            description:
              "Improve visibility, traffic, and sales with Shopify-focused SEO strategies. We optimize everything from site structure to on-page content to help your store rank and convert better.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Our Shopify Development Process"
        sectionParagraph="A proven, collaborative approach to building high-performing Shopify stores crafted to match your brand, engage your audience, and grow your business."
        cards={[
          {
            number: "01",
            title: "Discovery & Online Consultation",
            description:
              "We begin with a thorough session to understand your business goals, product range, brand identity, budget, and unique requirements. Our Shopify experts evaluate your needs and propose the most suitable development plan.",
          },
          {
            number: "02",
            title: "Custom Design & Planning",
            description:
              "Once the strategy is approved, we start designing your store with a focus on clean UI/UX, conversion paths, and mobile responsiveness. You'll receive design previews and updates to ensure complete alignment.",
          },
          {
            number: "03",
            title: "Development, UAT & QA",
            description:
              "Our development team brings your vision to life—building your Shopify store with custom features, apps, and integrations. Rigorous testing (QA) and User Acceptance Testing (UAT) ensure the site works flawlessly across all devices.",
          },
          {
            number: "04",
            title: "Final Delivery & Launch",
            description:
              "After testing and approvals, we launch your store and hand over all assets, documentation, and credentials. Your Shopify store is now ready to drive real business results.",
          },
          {
            number: "05",
            title: "Support & Store Maintenance",
            description:
              "Post-launch, we offer continuous monitoring, bug fixes, performance enhancements, and SEO support to keep your store optimized, secure, and growing.",
          },
          {
            number: "06",
            title: "Support & Store Maintenance",
            description:
              "Post-launch, we offer continuous monitoring, bug fixes, performance enhancements, and SEO support to keep your store optimized, secure, and growing.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Our Clients Trust Us"
        paragraph="We're not just developers – we’re your growth partners, focused on sustainable success."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-1.png",
            title: "Rich Experience",
            description:
              "With deep experience building and managing over 100 Shopify stores, our team is fluent in HTML, CSS, JavaScript, and Shopify Liquid. We’ve helped brands optimize performance and SEO to drive real eCommerce results.",
          },
          {
            image: "/imgs/circle/circle-icon-2.png",
            title: "Global Clientele",
            description:
              "Trusted by B2B and B2C clients across the U.S. and beyond, our Shopify development services have powered digital growth for businesses of all sizes. Our growing portfolio reflects proven reliability and consistent results.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-3.png",
            title: "Dedication to Quality",
            description:
              "You’ll have a single point of contact from start to finish—ensuring clear communication, timely updates, and a smooth development process that aligns with your vision.",
          },
          {
            image: "/imgs/circle/circle-icon-4.png",
            title: "Rapid Delivery",
            description:
              "Our data-backed strategies and performance-optimized builds have consistently delivered measurable improvements in website traffic, engagement, and online revenue for our clients.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="What People Ask Frequently"
        faqs={[
          {
            question: "What types of Shopify stores do you build?",
            answer:
              "Yes! We handle full migration with zero data loss and SEO protection.",
          },
          {
            question: "Can you help migrate my existing store to Shopify?",
            answer:
              "Absolutely. We offer long-term support plans and maintenance packages.",
          },
          {
            question: "Do you provide post-launch support and maintenance?",
            answer:
              "Absolutely. We offer long-term support plans and maintenance packages.",
          },
          {
            question: "How long does it take to develop a Shopify store?",
            answer:
              "Absolutely. We offer long-term support plans and maintenance packages.",
          },
          {
            question:
              "What makes Crescentic Digital different from other Shopify agencies?",
            answer:
              "Absolutely. We offer long-term support plans and maintenance packages.",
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
