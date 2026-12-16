import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/generative-ai" },
  title: "Boost Your Workflow with Generative AI Development Services",
  description:
    "Transform your digital strategy with generative AI solutions. We deliver AI tools that automate tasks, create visuals and engage customers like never before.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/generative-ai",
  },
  keywords: [
    " generative AI services",
    "generative AI",
    "AI content creation ",
    " AI chatbot ",
    "AI visual generator",
    "AI voice",
    " AI design",
    "AI coding assistant",
    "AI marketing",
    "AI document generator",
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

export default function GenerativeAI() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Boost Your Workflow with Generative AI Development Services"
        paragraph="Unlock the power of generative AI development services to automate content, captivate users, optimize workflows and drive next-level business innovation.
"
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-19-1.png"
        imageAlt="Custom Contact"
        useTypewriter={true}
      />
      <TwoColumnSection
        heading="Our Generative AI Services"
        paragraph="We offer generative AI services designed to transform how you create, engage and grow with AI-powered content, visuals, chatbots and intelligent automation."
        imageSrc="/imgs/services/img-19-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/generative-ai/icon-1-1.png",
            title: "AI Content Creation",
            description:
              "Content that connects and converts. Our AI content creation service crafts high-quality blogs, product descriptions and social media posts that sound human, stay on-brand and drive meaningful business results.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-2.png",
            title: "AI Chatbot Solutions",
            description:
              "Smarter conversations, less manual work. We provide AI chatbot solutions that deliver instant, intelligent responses 24/7, guiding customers, resolving queries and enhancing satisfaction while freeing up your team’s valuable time.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-3.png",
            title: "AI Visual Generator",
            description:
              "Create stunning visuals in minutes. From ad banners to social media creatives, we offer an AI visual generator that can cut visual production time by up to 60%, helping your team stay on-brand, fast and scalable.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-4.png",
            title: " AI Voice Studio",
            description:
              "Lifelike voices, no studio needed. Generate natural voiceovers, replicate your brand tone and create custom audio content for training, ads, or support using our advanced AI voice technology.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-5.png",
            title: "AI Design Prototypes",
            description:
              "From idea to interface instantly. Our AI design tools turn rough ideas into polished wireframes and mockups to help you visualize, test and refine faster with fewer revisions.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-6.png",
            title: " AI Coding Assistant",
            description:
              "Speed up development with ease. We offer an AI coding assistant that generates, reviews and debugs code in real time to help developers work smarter, save time and reduce technical errors confidently.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-2.png",
            title: "  AI Marketing Personalization",
            description:
              "Reach the right customer every time. We harness the power of AI marketing to personalize content, emails and offers at scale, boosting engagement and conversions like never before.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-4.png",
            title: " AI Document Generator",
            description:
              "Generate polished business documents in minutes. From pitch decks and proposals to reports and contracts, our AI document generator simplifies formatting and so your team can focus more on strategy than structure.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Generative AI Solutions?"
        paragraph="At Crescentic Digital, we blend innovation with strategic execution. Our Generative AI solutions are designed to help you automate intelligently, communicate creatively and operate more efficiently."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-84.png",
            title: "Tailored AI Solutions for Your Business",
            description:
              "No two businesses are alike. That’s why we craft generative AI development services tailored to your workflows, industry and goals, ensuring smooth integration, high performance and measurable results across operations.",
          },
          {
            image: "/imgs/circle/circle-icon-85.png",
            title: "Proven Expertise in AI Integration",
            description:
              "With years of experience and a deep understanding of enterprise systems, we specialize in embedding AI content creation capabilities into your existing platforms to boost performance without adding complexity.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-86.png",
            title: "Cutting-Edge AI Technology",
            description:
              "We work with the latest AI chatbot models and tools to deliver smart, scalable and forward-thinking solutions that give your brand a competitive edge in customer support and automation.",
          },
          {
            image: "/imgs/circle/circle-icon-87.png",
            title: "Ongoing Support and Optimization",
            description:
              "AI never stands still and neither do we. We provide continuous support and improvements to keep your AI visual generator tools up-to-date, high-performing and aligned with evolving creative needs.",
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
              "What makes Crescentic Digital’s Generative AI services stand out?",
            answer:
              "We deliver more than just automation. Our generative AI development services are tailored to your business goals, generating human-like content, visuals and interactions that boost engagement and real results.",
          },
          {
            question: " Can you personalize AI tools for my industry?",
            answer:
              "Absolutely. We adapt AI tools to your niche, whether it's eCommerce, education, SaaS or healthcare, using smart AI voice technology that connects authentically with your audience and improves brand experience.",
          },
          {
            question: "Do you support integration with existing platforms?",
            answer:
              "Yes, we do. We specialize in smooth integration, embedding AI design tools directly into your CMS, CRM, or internal systems to elevate creativity and usability without disrupting daily workflows.",
          },
          {
            question: " How secure are your AI solutions?",
            answer:
              "Security is at the core of everything we build. Whether it's customer data or business IP, we implement robust privacy protocols while deploying AI coding assistant features to streamline and safeguard development.",
          },
          {
            question: "Can you help optimize existing AI systems?",
            answer:
              "Of course. Our team can audit, refine and enhance your setup using generative AI development services to turn underperforming tools into personalized engines that drive clicks, engagement and long-term growth.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
