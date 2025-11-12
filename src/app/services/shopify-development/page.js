export const metadata = {
  title: "Grow Your Brand With Shopify Development Services",
  description:
    "Struggling to grow your store? Our expert Shopify Developers deliver great Shopify Services to design, optimize and scale your brand for more sales and success.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/shopify-development/",
  },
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
        heading=" Grow Your Brand With Shopify Development Services"
        paragraph="Our Shopify Development Services are built to transform your online store into a high-converting digital shopping experience."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-1-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Shopify Services"
        paragraph="Struggling to manage your Shopify store? Crescentic Digital has you covered by offering complete Shopify services, from expert design to maintenance support, to streamline growth and boost your brand."
        imageSrc="/imgs/services/img-1-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/icon-1-1.png",
            title: "Shopify Store Development",
            description:
              "Confusing storefronts drive customers away. Our Shopify store development creates sleek, fast-loading, mobile-friendly stores that reflect your brand and boost conversions through smooth navigation, smart structure and scalable performance.",
          },
          {
            image: "/imgs/services/icon-1-2.png",
            title: "Shopify Website Design",
            description:
              "A stunning site sells better. Our Shopify website design services blend responsive layouts, strategic UX and clear visuals, helping you turn browsers into buyers with a seamless shopping experience across all devices.",
          },
          {
            image: "/imgs/services/icon-1-3.png",
            title: "Shopify Migration",
            description:
              "Switching platforms? Our Shopify migration experts safely transfer your store while preserving SEO, product data and design. We ensure zero data loss, no broken links and a smooth transition from WooCommerce, Magento or any other system.",
          },
          {
            image: "/imgs/services/icon-1-4.png",
            title: "Shopify API Integration",
            description:
              "Complicated systems slowing you down? Our Shopify API integration services connect your store to CRMs, ERPs and apps, streamlining operations, improving data sync and giving your team real-time control with zero tech hassle.",
          },
          {
            image: "/imgs/services/icon-1-5.png",
            title: "Shopify App Development",
            description:
              "Generic apps won’t cut it. We offer Shopify app development tailored to your goals, building sleek, custom apps that enhance UX, automate tasks and add features without compromising speed or store performance.",
          },
          {
            image: "/imgs/services/icon-1-2.png",
            title: "Shopify SEO Services",
            description:
              "Get found by your ideal audience. Our Shopify SEO services improve rankings with optimized content, lightning-fast pages and technical SEO, attracting qualified traffic and growing your organic sales without altering your brand voice.",
          },
          {
            image: "/imgs/services/icon-1-1.png",
            title: "Shopify Security",
            description:
              "Cyber threats are real. Our Shopify security experts protect your store using SSL encryption, firewall setup and malware detection, keeping customer data safe, securing transactions and preserving your brand’s reputation and trust.",
          },
          {
            image: "/imgs/services/icon-1-3.png",
            title: "Shopify Maintenance",
            description:
              "Don’t let bugs slow you down. Our Shopify maintenance ensures your store stays updated, fast and secure by handling fixes, updates and performance checks so you can focus on growing your business.",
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
              "With hands-on experience in Shopify Development Services, we've built and managed 100+ high-performing stores. Our Shopify experts are fluent in HTML, CSS, JavaScript, Shopify Liquid and more, delivering optimized solutions that generate real eCommerce growth.",
          },
          {
            image: "/imgs/circle/circle-icon-2.png",
            title: "Global Clientele",
            description:
              "Our Shopify SEO services have helped B2B and B2C brands across the U.S. and globally grow traffic, leads and conversions. From startups to enterprises, we tailor scalable SEO strategies that deliver measurable success.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-3.png",
            title: "Dedication to Quality",
            description:
              "Whether it’s Shopify website design, migration or API integration, our clients enjoy dedicated support throughout the project. Clear communication, timely updates and solutions aligned with your goals every step of the way.",
          },
          {
            image: "/imgs/circle/circle-icon-4.png",
            title: "Rapid Delivery",
            description:
              "From Shopify app development to Shopify maintenance and security, our agile process ensures fast, data-driven delivery. We help boost performance, increase engagement and drive online revenue on time and without compromise.",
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
              "Crescentic Digital offers tailored Shopify solutions designed around your business goals. From design to seamless Shopify migration, we ensure your store stands out and grows effectively in a competitive eCommerce space.",
          },
          {
            question:
              "How can Crescentic Digital improve my Shopify website's performance and speed?",
            answer:
              "We boost your site's performance with simplified architecture and efficient Shopify API integration. This ensures faster load times, smoother functionality and a better shopping experience that keeps customers engaged and ready to convert.",
          },
          {
            question:
              " Does Crescentic Digital provide Shopify custom theme development?",
            answer:
              "Yes, we create custom themes that align with your brand identity. Whether you're starting new or upgrading through our Shopify Development Services, our designs are built for beauty, function and scalability.",
          },
          {
            question:
              "Is it possible for Crescentic Digital to add more apps or features to my Shopify store?",
            answer:
              "Definitely. Our Shopify app development team builds and integrates custom features that enhance functionality, improve store performance and support your specific business needs without affecting site speed or user experience.",
          },
          {
            question:
              "In what ways does Crescentic Digital handle Shopify website security issues?",
            answer:
              "Your protection matters. We strengthen Shopify security with SSL, malware scanning and regular updates to keep your customer data safe while maintaining trust and compliance with industry security standards.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
