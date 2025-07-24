export const metadata = {
  title: "Shopify Development Services | Custom eCommerce Solutions",
  description:
    "Crescentic Digital offers expert Shopify development, theme customization, migration, and scalable store solutions tailored to your business.",
  keywords: [
    "Shopify Development ",
    "Services",
    "Shopify agency",
    "Shopify website",
    "Shopify SEO services",
    "Shopify website developers",
    "Shopify Developers",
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
        heading="Grow Your Brand With Shopify Development Services"
        paragraph="Our Shopify Development Services are designed to transform your online store into a high-converting digital shopping experience."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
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
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Shopify Developers"
        paragraph="Trying to find the best Shopify developers to boost your online store? Growing your business is now simpler than ever due to Crescentic Digital's results-driven solutions, lightning-fast service and trusted experience."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-1.png",
            title: "Rich Experience",
            description:
              "With deep experience building and managing over 100 Shopify stores, our Shopify website developers are fluent in HTML, CSS, JavaScript and Shopify Liquid. We’ve helped brands optimize performance to drive real eCommerce results.",
          },
          {
            image: "/imgs/circle/circle-icon-2.png",
            title: "Global Clientele",
            description:
              "Trusted by B2B & B2C clients across the U.S. and beyond, our Shopify SEO services have powered digital growth for businesses of all sizes. Our growing portfolio reflects proven reliability and consistent results.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-3.png",
            title: "Dedication to Quality",
            description:
              "Having a single point of contact from beginning to end will guarantee effective communication, prompt updates and a seamless Shopify Development Services process that fits your goals.",
          },
          {
            image: "/imgs/circle/circle-icon-4.png",
            title: "Rapid Delivery",
            description:
              "Our data-backed strategies with optimized Shopify Services have consistently delivered measurable improvements in website traffic, engagement and online revenue for our clients.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="FAQs"
        faqs={[
          {
            question:
              "Why should I choose Crescentic Digital for my Shopify development needs?",
            answer:
              "We offer a targeted partnership in addition to Shopify development. For a smooth eCommerce experience that makes you stand out in the market, our team offers customized solutions that are focused on your particular company goals.",
          },
          {
            question:
              "How can Crescentic Digital improve my Shopify website's performance and speed?",
            answer:
              "Skilled Shopify developers at Crescentic Digital use modern techniques to increase the effectiveness and performance of your website. We use best practices and simplify the architecture of your website to provide  a quick, responsive purchasing experience to your clients.",
          },
          {
            question:
              "Does Crescentic Digital provide Shopify custom theme development?",
            answer:
              "Yes, we do! Our Shopify Designers at Crescentic Digital specialize in designing custom Shopify themes that capture your brand’s essence.  For more information, contact us. ",
          },
          {
            question:
              "Is it possible for Crescentic Digital to add more apps or features to my Shopify store?",
            answer:
              "Of course! Our experts are able to incorporate Shopify-compatible apps and features into your Shopify store. Our Shopify development services help you easily enhance your website’s functionality.",
          },
          {
            question:
              "In what ways does Crescentic Digital handle Shopify website security issues?",
            answer:
              "We put your Shopify store's security first by putting the newest security features in place. To protect your data, our Shopify website developers add encryption methods, perform comprehensive security assessments and upgrade your website on a regular basis. Get in touch with us for further details.♣",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
