import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/answer-engine-optimization" },
  title: "Answer Engine Optimization (AEO) Services | Crescentic Digital",
  description:
    "Improve your visibility in AI-generated answers with expert AEO services. Optimize your content for ChatGPT, Google AI Overviews, Perplexity, Claude and more.",
  alternates: {
    canonical:
      "https://www.crescenticdigital.com/services/answer-engine-optimization",
  },
  keywords: [
    "Answer Engine Optimization",
    "AEO Services",
    "AEO Agency",
    "Answer Engine Optimization Agency",
    "AI Search Optimization",
    "AI SEO Services",
    "Generative Engine Optimization (GEO)",
    "ChatGPT Optimization",
    "Google AI Overviews Optimization",
    "Perplexity Optimization",
    "Microsoft Copilot Search Optimization",
    "Gemini Search Optimization",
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

export default function AnswerEngineOptimization() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Get Your Business Found in AI-Powered Search"
        paragraph="Your customers are asking ChatGPT, Google AI, Claude and other AI search tools for recommendations. We help your business become easier to discover, understand, and reference when those questions are asked."
        buttonText="Get Your AEO Consultation"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/aeo/aeo.png"
        imageAlt="Custom Contact"
        useTypewriter={true}
      />
      <TwoColumnSection
        heading="Our Answer Engine Optimization Services"
        paragraph="Showing up in traditional search results is only part of the picture. We help businesses improve their visibility across AI-powered search experiences by strengthening their content, website structure, and online credibility."
        imageSrc="/imgs/services/aeo/main-s.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        iconWidth={80}
        iconHeight={80}
        cards={[
          {
            image: "/imgs/services/aeo/AISearchVisibilityOptimization.png",
            title: "AI Search Visibility Optimization",
            description:
              "People are asking AI tools which companies to trust, what services to choose, and where to find the right solutions. We optimize your website and digital presence to improve your chances ofappearing in Claude,Chat-GPT,Gemini and more.",
          },
          {
            image: "/imgs/services/aeo/Content&AnswerOptimization.png",
            title: "Content & Answer Optimization",
            description:
              "Your website should answer customer questions clearly. We improve existing content, develop useful FAQs, and structure service pages around the information your audience actually needs when researching a business like yours.",
          },
          {
            image: "/imgs/services/aeo/TechnicalAEO&StructuredData.png",
            title: "Technical AEO & Structured Data",
            description:
              "A website needs more than good content. We review crawlability, indexing, internal links, page structure, and relevant schema markup to help search engines understand your business and access important information.",
          },
          {
            image:
              "/imgs/services/aeo/BrandAuthority&AIDiscoverability.png",
            title: "Brand Authority & AI Discoverability",
            description:
              "AI search visibility depends partly on how clearly and consistently your business is represented online. We strengthen your brand information, improve relevant business listings, and identify opportunities to build credibility.",
          },
          {
            image: "/imgs/services/aeo/AI-PoweredcontentOptimization.png",
            title: "AI-Powered Content Optimization",
            description:
              "AI tools rely on relevant, structured, and authoritative content to generate answers. We optimize your website content to make your brand easier to understand, recognize, and recommend across AI-powered search platforms.",
          },
          {
            image: "/imgs/services/aeo/BrandAuthority&Trustbuilding.png",
            title: "Brand Authority & Trust Building",
            description:
              "AI platforms prioritize credible sources when answering user queries. We strengthen your brand’s digital authority through strategic content optimization, relevant mentions, and trust signals that improve your online presence.",
          },
          {
            image: "/imgs/services/aeo/ConversationalSearchOptimization.png",
            title: "Conversational Search Optimization",
            description:
              "People use natural questions to find products, services, and expert recommendations. We optimize your content around conversational search queries to help your business become more visible in AI-generated responses.",
          },
          {
            image: "/imgs/services/aeo/AISearchPerformanceTracking.png",
            title: "AI Search Performance Tracking",
            description:
              "Understanding your visibility across AI platforms is essential for long-term growth. We monitor brand mentions, search presence, and AI-generated recommendations to identify opportunities and continuously improve your AEO strategy.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Answer Engine Optimization?"
        paragraph="Getting mentioned in an AI-generated answer takes more than adding keywords to a page. Your content needs to be useful, your website needs to be accessible, and your business information needs to be consistent. We bring these pieces together with a strategy built around your customers and business goals."
        boxes={[
          {
            image: "/imgs/services/aeo/p1.png",
            title: "We Focus on the Questions Your Customers Actually Ask",
            description:
              "Every business has a different audience. We study how potential customers search, compare services, and ask for recommendations. This helps us focus on the questions and topics that matter most to your business.",
          },
          {
            image: "/imgs/services/aeo/p2.png",
            title: "Your Website Gets More Than a Content Refresh",
            description:
              "We look beyond wording and keywords. From technical SEO and structured data to internal linking and content organization, we address the issues that can make your business harder for search engines to discover and understand.",
            reverse: true,
          },
          {
            image: "/imgs/services/aeo/p3.png",
            title: "We Connect AI Visibility With Business Opportunities",
            description:
              "Being mentioned in an AI answer is useful, but attracting the right customers matters more. We focus on relevant searches where people are looking for services, comparing providers, or preparing to make a decision.",
          },
          {
            image: "/imgs/services/aeo/p4.png",
            title: "Clear Communication and Ongoing Improvement",
            description:
              "AI-powered search continues to change. We track relevant visibility signals, review what is working, and adjust our approach as new opportunities appear. You get clear updates on the work completed and the areas that need attention.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="Frequently Asked Questions About AEO"
        faqs={[
          {
            question: "What is Answer Engine Optimization (AEO)?",
            answer:
              "Answer Engine Optimization is the process of improving your website and online presence so AI-powered search tools can more easily discover, understand, and reference information about your business. It focuses on clear content, technical accessibility, and credible information that helps answer relevant customer questions.",
          },
          {
            question: "How is AEO different from traditional SEO?",
            answer:
              "Traditional SEO helps improve your visibility in search engine results. AEO builds on those foundations with a focus on how your business information is understood and referenced in AI-generated answers. Both work together, and a strong SEO foundation remains important for AI search visibility.",
          },
          {
            question:
              "Can AEO help my business appear in ChatGPT and Google AI results?",
            answer:
              "AEO can improve your business's readiness for AI-powered discovery by making its content more accessible, relevant, and trustworthy. However, no agency can guarantee that a specific AI platform will mention or recommend your business. Results depend on the question, platform, available sources, and other factors.",
          },
          {
            question: "Does my business need AEO if I already invest in SEO?",
            answer:
              "AEO can be a useful addition to your existing SEO strategy. Customers now use both traditional search engines and AI tools to research products, compare service providers, and find answers. AEO helps you evaluate how well your existing website serves those newer search experiences.",
          },
          {
            question:
              "How long does Answer Engine Optimization take to show results?",
            answer:
              "There is no fixed timeline. Some improvements, such as clearer website content and technical fixes, can be implemented relatively quickly. Changes in AI search visibility can take longer and vary by platform, competition, and the quality of information available about your business.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
