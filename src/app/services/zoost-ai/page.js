import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/zoost-ai" },
  title: "Stop Losing, Start Converting with Zoost Assistant Services",
  description:
    "Boost conversions with Zoost AI services. Automate support, recover carts, and provide personalized product recommendations for a seamless shopping experience.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/zoost-ai",
  },
  keywords: [
    "virtual assistant services",
    "ai assistant",
    "ai sales assistant ",
    "customer engagement",
    "product recommendations",
    "checkout optimization",
    "automate support",
    "cart recovery",
    "sales assistant",
  ],
};

import React from "react";
import ServicesBanner from "@/app/components/global-components/services-banner/servicesbanner";
import TwoColumnSection from "@/app/components/global-components/two-column/twocolumn";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import ZoostBar from "@/app/components/global-components/counter/ZoostBar";
import ZoostFeature from "@/app/components/zoost-components/ZoostFeature";
import ZoostHowItWorks from "@/app/components/zoost-components/ZoostHowItWork";
import ZoostModernStores from "@/app/components/zoost-components/ZoostModernStores";
import ZoostCtaSection from "@/app/components/zoost-components/ZoostCtaSection";

export default function ZoostAI() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/zoost/banner.webp"
        heading="Stop Losing, Start Converting with Zoost Assistant Services"
        paragraph="Zoost AI offers assistant services that tackle every unanswered question, confusing product page, and abandoned cart, ensuring no sales are lost. It answers, recommends, and drives customers to checkout, all without extra staff."
        buttonText="Book a Live Demo"
        buttonLink="/contact#contact-section"
        headingClass="typewriter-effect"
        imageSrc="/imgs/services/zoost/zoost-banner.png"
        imageAlt="Zoost AI Assistant"
        reverse={true}
        useTypewriter={true}
        overlay={false}
      />
      <TwoColumnSection
        heading="Virtual Assistant Services"
        paragraph="Our virtual assistant services enhance your customer experience by streamlining interactions, providing instant support, and boosting conversions. With tailored solutions, we ensure every step from browsing to purchase seamless."
        imageSrc="/imgs/services/zoost/virtial-assistant.png"
        imageAlt="Virtual Assistant Zoost"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/zoost/Real Time Customer Engagement.png",
            title: "Real Time Customer Engagement",
            description:
              "Engage your customers like never before! With real-time customer engagement, your business can build personalized connections instantly, improving satisfaction and retention. Tailor interactions that drive loyalty and conversions.",
          },
          {
            image: "/imgs/services/zoost/AI Product Recommendations.png",
            title: " AI Product Recommendations",
            description:
              "Ever wondered how to boost sales effortlessly? AI-powered product recommendations personalize your customers' shopping experience, offering them products they'll love and increasing your average order value.",
          },
          {
            image: "/imgs/services/zoost/Checkout Optimization Assistance.png",
            title: "Checkout Optimization Assistance",
            description:
              "Struggling with cart abandonment? Checkout optimization ensures a smooth, seamless process, eliminating friction and providing your customers with a quick, hassle-free payment experience that drives higher conversions.",
          },
          {
            image: "/imgs/services/zoost/Automate Support with AI.png",
            title: "Automate Support with AI",
            description:
              "Why spend time on repetitive tasks when AI can do it for you? Automate support with AI to answer common questions instantly, providing 24/7 assistance while freeing up your team for more complex issues.",
          },
          {
            image: "/imgs/services/zoost/Cart Recovery Automation.png",
            title: "Cart Recovery Automation",
            description:
              "Did a customer leave their cart behind? Cart recovery automation brings those lost sales back by sending timely reminders and offering incentives, leading to increased conversions and reduced abandonment.",
          },
          {
            image: "/imgs/services/zoost/247 Sales Assistant.png",
            title: "24/7 Sales Assistant",
            description:
              "Imagine having a sales assistant available around the clock. A 24/7 assistant services can engage with visitors, recommend products, and assist through every step, ensuring customers never leave without making a purchase.",
          },
          {
            image: "/imgs/services/zoost/Smart Upselling and Cross-Selling.png",
            title: "Smart Upselling & Cross-Selling",
            description:
              "Want to increase your sales effortlessly? AI-powered upselling and cross-selling suggest relevant products, upgrades, and bundles based on customer preferences, helping shoppers discover more value while boosting your average order value and revenue.",
          },
          {
            image: "/imgs/services/zoost/AI-Powered Shopping Guidance.png",
            title: "AI-Powered Shopping Guidance",
            description:
              "Confused shoppers often leave without buying! AI-powered shopping guidance helps customers compare products, explore features, and find the perfect match instantly, making purchasing decisions easier while improving satisfaction and driving more conversions.",
          },
        ]}
      />
      <ZoostBar />
      <ZoostFeature />
      <ZoostHowItWorks />
      <ZoostModernStores />
      <ZoostCtaSection />
      <FaqSection
        heading="What People Ask Frequently"
        color="bg-[#3C90DB]"
        faqs={[
          {
            question: "What is Zoost AI and how can it help my business?",
            answer:
              "Zoost AI is an intelligent assistant that boosts conversions, handles queries, recommends products, recovers abandoned carts, and optimizes checkout with assistant services.",
          },
          {
            question: "Which industries can benefit from Zoost AI?",
            answer:
              "Zoost AI benefits ecommerce, retail, and service industries, enhancing customer engagement, boosting sales, reducing abandonment, and streamlining support across all sectors.",
          },
          {
            question: "Is Zoost AI easy to integrate with my existing systems?",
            answer:
              "Yes, Zoost AI integrates seamlessly with platforms like Shopify, WooCommerce, BigCommerce, and Adobe Commerce, providing effortless compatibility with existing systems.",
          },
          {
            question: "Does Zoost AI offer analytics and reporting features?",
            answer:
              "Zoost AI provides detailed analytics, tracking customer interactions, sales, and behavior, helping you optimize strategies and drive better results through data insights.",
          },
          {
            question:
              "Is there support available if I face issues with Zoost AI?",
            answer:
              "Yes, Zoost AI offers 24/7 customer support to resolve issues, ensuring smooth operation and helping you maximize your business’s performance with expert assistance services.",
          },
        ]}
      />
    </>
  );
}
