export const metadata = {
  title: "Generative AI Development Services | Custom AI Solutions",
  description:
    "Build LLM-powered apps, AI chatbots, and content automation tools with Crescentic Digital. Tailored solutions using OpenAI, LangChain & more.",
  keywords: [
    " generative AI development",
    "LLM integration",
    "GPT chatbot development",
    " AI automation",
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
        heading="Transform Your Business with Generative AI"
        paragraph="We build unique online and mobile applications using generative AI to enhance user experiences, improve steps and boost business growth."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-19-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our Generative AI & Innovation Services"
        paragraph="Our services for generative AI and digital innovation help businesses in harnessing AI's potential to create more intelligent and effective solutions.  Our innovative products improve customer satisfaction and increase efficiency."
        imageSrc="/imgs/services/img-19-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/generative-ai/icon-1-1.png",
            title: "AI-Powered Web Development",
            description:
              "We build scalable, intelligent websites with AI capabilities like smart search, personalised experiences and dynamic content creation that increase user engagement and efficiency.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-2.png",
            title: "Smart Mobile App Development",
            description:
              "Our AI-powered mobile app development improves cross-platform, iOS and Android applications with voice interfaces and customised content, providing outstanding user experiences across all platforms.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-3.png",
            title: "AI-Integrated DevOps",
            description:
              "We use artificial intelligence (AI) and machine learning to optimise your development processes. By automating activities like scaling, testing and performance, we increase productivity and simplify the whole development lifecycle.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-4.png",
            title: "AI Chatbot Development",
            description:
              "We create AI chatbots driven by LLMs that provide organic, human-like dialogues for lead generation, customer support, onboarding and other purposes, improving your interactions with and happiness from customers.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-5.png",
            title: "Generative Engagement Systems",
            description:
              "We create platforms driven by AI that create content, customise user experiences and encourage deeper involvement, increasing customer retention and fostering company growth.",
          },
          {
            image: "/imgs/services/generative-ai/icon-1-6.png",
            title: "AI Research & Innovation Labs",
            description:
              "We collaborate with companies to build modern AI applications, such as synthetic media and self-governing agents, developing creative solutions that are customised to address the unique problems faced by your sector.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Generative AI process"
        sectionParagraph="Our Generative AI strategy is focused on using modern tools to provide intelligent, customised solutions that boost customer satisfaction and corporate processes.  We help you make AI work."
        cards={[
          {
            number: "01",
            title: "Discovery & Understanding",
            description:
              "We begin by learning about your company's objectives, difficulties, and requirements.  This helps in defining how to incorporate generative AI to maximise benefits and efficiently address issues.",
          },
          {
            number: "02",
            title: "Data Collection & Analysis",
            description:
              "We collect and examine your data to identify patterns and trends.  This stage guarantees the accuracy, applicability and decision-making capacities of the AI models we develop.",
          },
          {
            number: "03",
            title: "AI Model Development",
            description:
              "Our group creates and constructs unique AI models that provide content, automate processes and customise user experiences.  These models are especially made to fit your company's requirements and user preferences.",
          },
          {
            number: "04",
            title: "Implementation & Integration",
            description:
              "We incorporate the AI model into your current systems once it has been built.  We guarantee seamless communication with your platform, ensuring that the AI performs effectively in every step.",
          },
          {
            number: "05",
            title: "Testing & Optimization",
            description:
              "We evaluate the AI solutions extensively to make sure they perform as expected.  We optimise performance by making necessary modifications and enhancements to guarantee optimal user experience and outcomes.",
          },
          {
            number: "06",
            title: "Ongoing Monitoring & Support",
            description:
              "We keep an eye on the AI's performance once it is put into use, updating and improving it as necessary. T o guarantee that the system adapts to your company and technological advancements, we provide continuous support.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Generative AI Services?"
        paragraph="We provide unique, creative solutions that enhance your company using generative artificial intelligence.  You may engage customers, increase growth and simplify processes with our support."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-84.png",
            title: "Tailored AI Solutions for Your Business",
            description:
              "We comprehend your distinct company demands and develop AI solutions that are suited to address your particular problems, guaranteeing optimal effectiveness, customisation and value for your business operations.",
          },
          {
            image: "/imgs/circle/circle-icon-85.png",
            title: "Proven Expertise in AI Integration",
            description:
              "We are experts in incorporating Generative AI into your systems with ease due to our years of expertise.  Our team makes sure AI functions properly and improves the functionality of your current platforms.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-86.png",
            title: "Cutting-Edge AI Technology",
            description:
              "We provide creative, effective solutions by using the most recent developments in generative artificial intelligence.  Our technology is designed to help you stay ahead of the competition and enhance your company operations.",
          },
          {
            image: "/imgs/circle/circle-icon-87.png",
            title: "Ongoing Support and Optimization",
            description:
              "After installation, we continue.  Our staff guarantees that your generative AI solutions stay current, efficient and in line with your changing company goals by offering ongoing support and improvement.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "What is Generative AI, and how can it help my business?",
            answer:
              "Generative AI refers to AI systems that can create new content—text, images, code, and more—based on patterns learned from data. Businesses use it to automate content creation, build intelligent chatbots, generate insights, personalize customer experiences, and more.",
          },
          {
            question: "  What kinds of Generative AI solutions do you build?",
            answer:
              " We develop a wide range of solutions including GPT-based chatbots, AI-powered content generators, AI knowledge assistants, smart search systems, customer support automation, and tailored LLM (Large Language Model) integrations within apps and platforms.",
          },
          {
            question: "Why do users leave my site after just a few seconds?",
            answer:
              " Many users leave fast when pages take too long to load or feel too busy. We build websites that load fast and guide users to take action. Our team knows what keeps people engaged and what makes them click away.",
          },
          {
            question: "How secure are your AI integrations?",
            answer:
              " Security is a top priority. We follow industry best practices for encryption, API management, access control, and cloud security. We also support on-premises deployments for enterprise clients needing maximum data protection.",
          },
          {
            question:
              "Can you integrate Generative AI into our existing software or product?",
            answer:
              "Absolutely. Our team specializes in integrating AI into existing systems, whether it’s a CRM, mobile app, website, or internal tool. We ensure seamless connectivity and performance through custom APIs and scalable architecture.",
          },
          {
            question:
              "Do you offer custom AI model training or only pre-trained models like GPT?",
            answer:
              "We offer both. Depending on your business needs, we can fine-tune pre-trained models like GPT or develop smaller, custom AI models using proprietary or domain-specific data.",
          },
          {
            question: "What’s the typical timeline for an AI project?",
            answer:
              "Most MVP-level AI solutions (like a chatbot or content generator) can be delivered in 4–8 weeks. Complex platform integrations or enterprise-grade systems may take longer, depending on scope and data requirements.",
          },
          {
            question: " Do I need technical knowledge to work with your team?",
            answer:
              " Not at all. We offer end-to-end support—from ideation and strategy to development and launch. Our team communicates clearly and aligns with your business goals, whether you're technical or non-technical.",
          },
          {
            question: " What industries do you serve with Generative AI?",
            answer:
              "We’ve delivered AI-powered solutions for industries such as eCommerce, healthcare, education, SaaS, finance, and logistics. Our flexible approach ensures relevance to your domain.",
          },
          {
            question: "Can you build multilingual AI chatbots?",
            answer:
              "Yes. We build multilingual and regionally localized chatbots using NLP and LLMs that support global engagement, including right-to-left languages like Arabic.",
          },
          {
            question:
              " What makes Crescentic Digital different from other AI providers?",
            answer:
              "We combine deep AI/ML expertise with world-class design, engineering, and DevOps teams—offering end-to-end delivery with security, performance, and business outcomes in focus. We don’t just deploy models; we build usable, valuable products.",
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
