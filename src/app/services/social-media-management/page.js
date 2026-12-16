import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/social-media-management" },
  title: "Maximize Reach with Social Media Management Services",
  description:
    "Drive engagement and visibility with our social media services. From strategy to content, ads & management, we help your brand grow across every major platform.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/social-media-management",
  },
  keywords: [
    "social media management",
    "social media strategy",
    "content creation",
    "community management",
    "social media advertising",
    "influencer marketing",
    "performance analytics",
    "reputation management",
    "social media services",
    "social media management services ",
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

export default function SocialMediaManagement() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Maximize Reach with Social Media Management Services"
        paragraph="Fuel your brand’s growth with powerful social media management services that spark engagement, build loyalty and dominate online visibility."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-13-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Social Media Services"
        paragraph="Ready to make your brand shine? Our Social Media Services combine strategic planning, compelling content and expert management to grow your online presence across every major platform."
        imageSrc="/imgs/services/img-13-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/smm/icon-1-1.png",
            title: "Social Media Strategy",
            description:
              "Struggling to drive results online? Our social media strategy service analyzes your audience, competitors and trends to create customized plans that drive stronger connections and real business impact.",
          },
          {
            image: "/imgs/services/smm/icon-1-2.png",
            title: "Social Media Advertising",
            description:
              "Reach billions with precision. Our social media advertising services craft targeted campaigns using smart A/B testing and budget control to drive more leads straight to your website.",
          },
          {
            image: "/imgs/services/smm/icon-1-3.png",
            title: "Content Creation & Scheduling",
            description:
              "Captivate your audience with scroll-stopping visuals. Our content creation team delivers stunning designs, compelling captions and scheduled posts that showcase your brand while keeping your feed fresh and engaging.",
          },
          {
            image: "/imgs/services/smm/icon-1-4.png",
            title: "Community Management",
            description:
              "Timely engagement builds loyalty. Our community management team handles messages, moderates comments and responds quickly to create genuine interactions that keep your brand active, approachable, and top of mind.",
          },
          {
            image: "/imgs/services/smm/icon-1-5.png",
            title: "Influencer Marketing",
            description:
              "Amplify your reach with influencer marketing. We connect you with trusted creators, manage every campaign detail and track results to help your brand gain authentic exposure and audience trust.",
          },
          {
            image: "/imgs/services/smm/icon-1-6.png",
            title: "Reputation Management",
            description:
              "Protect your image before it’s too late. Our reputation management experts handle review responses, monitor sentiment and resolve issues fast to maintain your credibility and build customer confidence.",
          },
          {
            image: "/imgs/services/smm/icon-1-2.png",
            title: "Platform-Specific Optimization",
            description:
              "Each platform is different, so we tailor every detail. Our platform-specific optimization customizes profiles and content to match each channel’s algorithm, ensuring your brand stays relevant for every social media platform.",
          },
          {
            image: "/imgs/services/smm/icon-1-1.png",
            title: "Performance Analytics & Reporting",
            description:
              "No more guesswork. Our performance analytics tools track reach, engagement and conversions in real-time, helping you refine strategies and make smarter decisions with clear, data-driven insights.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Social Media Management?"
        paragraph="Tired of inconsistent results? At Crescentic Digital, our social media management is built to boost your brand with expert strategy, creative execution and real-time optimization."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-57.png",
            title: "Everything Handled by In-House Experts",
            description:
              "With our all-in-one social media management services, every detail from scheduling to campaign execution is handled by skilled in-house pros. You get brand consistency, faster delivery, and direct, reliable communication.",
          },
          {
            image: "/imgs/circle/circle-icon-58.png",
            title: "Industry-Focused Social Media Strategy",
            description:
              "A one-size-fits-all approach doesn’t work. Our tailored social media strategy is built around your industry, aligning audience preferences, platform trends, and business goals for maximum relevance.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-59.png",
            title: "Clear Reports with Actionable Insights",
            description:
              "We don’t just show you numbers. Through detailed performance analytics, we help you track engagement, identify opportunities, and continuously improve your campaigns for better results.",
          },
          {
            image: "/imgs/circle/circle-icon-60.png",
            title: "One Contact for Everything You Need",
            description:
              "Skip the confusion of multiple contacts. Your dedicated manager coordinates content planning, community management, and campaign updates to keep everything smooth, organized, and on-brand.",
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
              "What’s included in your social media management services?",
            answer:
              "Our social media management services include strategy development, content, platform optimization and audience engagement to build a strong online presence and drive growth across all your social channels.",
          },
          {
            question: "How can content creation help my business grow?",
            answer:
              "Effective content keeps your brand consistent, engaging, and relevant. We design eye-catching visuals, write compelling captions, and schedule posts to connect with your audience and increase brand loyalty.",
          },
          {
            question:
              "What results can I expect from social media advertising?",
            answer:
              "Our social media advertising service creates data-driven, targeted campaigns to increase visibility, attract the right audience and turn views into clicks, driving measurable leads and real business conversions.",
          },
          {
            question: "How does influencer marketing benefit my brand?",
            answer:
              "Influencer marketing helps you connect with new, loyal audiences through authentic voices your audience trusts. We partner you with trusted creators who align with your brand to drive authentic engagement and long-term customer trust.",
          },
          {
            question: "How do you protect and improve my brand’s reputation?",
            answer:
              "Our reputation management service monitors reviews, addresses customer concerns, and ensures a positive brand image across platforms to strengthen credibility and maintain trust with your audience.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
