export const metadata = {
  title: "SEO Services for B2B Brands | Crescentic Digital",
  description:
    "Transparent, algorithm-safe SEO to grow traffic and leads. Keyword research, technical audits, content, and link building.",
  keywords: ["SEO services", "B2B SEO", "technical SEO", "link building"],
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
        heading="SEO That Accelerates Your Success"
        paragraph="Our SEO services increase your ranks, foster trust and increase conversions through skilled planning, thorough study and skilled performance."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-11-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="SEO Solutions to Accelerate Your Growth"
        paragraph="We offer specialized, results-oriented SEO services that enhance every aspect of your website, from page optimization and technical performance to appealing content, well-chosen keywords and strong backlinks that increase search engine exposure."
        imageSrc="/imgs/services/img-11-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/seo/icon-1-1.png",
            title: "Technical & On-Page SEO",
            description:
              "We tackle technical problems like crawlability, speed, mobile friendliness, internal linking, metadata and structure to create a strong website foundation that both users and search engines will appreciate.",
          },
          {
            image: "/imgs/services/seo/icon-1-2.png",
            title: "Content Marketing ",
            description:
              "We develop subject clusters, landing pages and blog entries that are optimized for search engines to represent your brand voice, rank highly and convert visitors into buyers.",
          },
          {
            image: "/imgs/services/seo/icon-1-3.png",
            title: "Smart Link Building",
            description:
              "We generate high-quality backlinks using safe, tried-and-true techniques including outreach, digital PR and guest blogging that gradually raise your website authority and ranks.",
          },
          {
            image: "/imgs/services/seo/icon-1-4.png",
            title: "Local SEO Solutions",
            description:
              "We make sure that your Google Business Profile is optimally set up, citations are built, maps are enhanced for visibility, and even local keywords your community searches are being employed to ensure you’re recognized in local searches.",
          },
          {
            image: "/imgs/services/seo/icon-1-5.png",
            title: "E-commerce SEO Support",
            description:
              "We improve your product visibility using structured data, intelligent category design and descriptions filled with relevant keywords to aid both customers and search engines in easily trusting and finding you.",
          },
          {
            image: "/imgs/services/seo/icon-1-6.png",
            title: "B2B SEO Strategy",
            description:
              "The goal of our B2B SEO is to generate high-quality leads by supporting each step of your customers' decision-making process with funnel-focused content, account-based strategies and targeted keywords.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Service Engine Optimization (SEO) Process"
        sectionParagraph="Our SEO approach is made to remain completely in line with Google's changing algorithms while increasing your search exposure, attracting targeted visitors and converting leads."
        cards={[
          {
            number: "01",
            title: "Deep SEO Audit",
            description:
              "To find chances and create a plan that works, we begin with a thorough audit of your website, looking at technical problems, on-page SEO, backlinks, speed and competition.",
          },
          {
            number: "02",
            title: "Smart Keyword Strategy",
            description:
              "We look into high-value, intent-driven keywords that your target audience is using, then arrange and map them to the pages of your website to increase search engine exposure, traffic and company expansion.",
          },
          {
            number: "03",
            title: "Powerful On-Page Optimization",
            description:
              "We enhance the user experience, internal links, headers, metadata and page structure to assist search engines effectively, analyze your website and keep users interested for longer.",
          },
          {
            number: "04",
            title: "Technical SEO Fixes",
            description:
              "We address crawl faults, add schema, speed up load times, handle mobile problems and make sure search engines can easily comprehend, index and rank your website.",
          },
          {
            number: "05",
            title: "Strategic Content Creation",
            description:
              "We create SEO-focused content, such as landing pages, product descriptions, blogs and useful guides, that are designed to be consistent with user intent, raise ranks and entice users to return.",
          },
          {
            number: "06",
            title: "Growth Through Backlinks",
            description:
              "To improve your ranks and reputation in your sector, we establish authority by obtaining high-quality backlinks using secure techniques including outreach, guest blogging and digital public relations.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for SEO?"
        paragraph="We deliver proven SEO strategies backed by experience, research and transparency to help your business grow safely, sustainably, and with real, measurable results."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-49.png",
            title: "Over 10 Years of SEO Experience",
            description:
              "Our talented staff provides extensive SEO experience that produces long-lasting results for all types of businesses, having achieved success across sectors for more than 10 years.",
          },
          {
            image: "/imgs/circle/circle-icon-50.png",
            title: "Google-Compliant, Algorithm-Safe Practices",
            description:
              "We use only legal SEO techniques and follow Google-safe, algorithm-proof approaches to maintain your site's high rating and complete protection from search engine penalties.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-51.png",
            title: "Growth Strategy Backed by Research",
            description:
              "To generate targeted traffic and qualified leads, our keyword and content strategies are never based on guessing but rather on search data, user intent and analytics.",
          },
          {
            image: "/imgs/circle/circle-icon-52.png",
            title: "Track Performance, Measure Real ROI",
            description:
              "To help you always understand performance and how SEO advances your company objectives, we offer monthly updates, important analytics and insightful information.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "How long does it take to see SEO results?",
            answer:
              "Most websites begin seeing noticeable improvements within 3 to 6 months which still relies on how effective your SEO strategy is. SEO is a long-term strategy that builds consistent growth over time.",
          },
          {
            question: "Will SEO improve my website traffic?",
            answer:
              "Yes. By optimizing your site for search engines and users, SEO helps increase visibility and attract more qualified, organic traffic.",
          },
          {
            question: "Do you offer local SEO services?",
            answer:
              "Absolutely. We optimize your business for local searches, map listings, and local citations to help you connect with nearby customers effectively.",
          },
          {
            question: "Can you optimize existing content?",
            answer:
              "Yes. We audit your current content for improved clarity, verifying it fulfills the user search intent, uses the right keyword targeting, and much more, boosting rankings without starting from scratch.",
          },
          {
            question: "How do you measure SEO success?",
            answer:
              "We track keyword rankings, organic traffic, bounce rates, and conversions using analytics and monthly reports, ensuring your SEO goals are being met.",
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
