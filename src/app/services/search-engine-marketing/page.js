export const metadata = {
  title: "SEM & PPC Management Services | Google Ads Experts",
  description:
    "Maximize ROI with expertly managed PPC campaigns. Google Ads, Bing Ads, remarketing, and data-driven ad targeting.",
  keywords: [
    "SEM services",
    "PPC management",
    " Google Ads",
    "paid search marketing",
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
        heading="Boost Your Business With Search Engine Marketing"
        paragraph="We develop ROI-driven paid SEM solutions that convert ad clicks into leads, increased conversions and measurable company expansion."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-12-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Search Engine Marketing Services"
        paragraph="Our end-to-end SEM services are designed to increase conversions, click and exposure.  From retargeting to Google Ads, our data-driven strategy guarantees that your investment has the greatest possible financial effect."
        imageSrc="/imgs/services/img-12-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/sem/icon-1-1.png",
            title: "Google Ads Management",
            description:
              "We create audience-specific, high-performing Search, Display, Shopping and YouTube campaigns that guarantee each click generates a return on investment and advances your company's goals.",
          },
          {
            image: "/imgs/services/sem/icon-1-2.png",
            title: "Bing Ads Management",
            description:
              "We design Microsoft Ads strategies that work for Bing and its partner networks, giving you more cost-effective traffic possibilities and less competition to reach a quality audience.",
          },
          {
            image: "/imgs/services/sem/icon-1-3.png",
            title: "Local & Geo Targeting PPC",
            description:
              "Our campaigns are ideal for companies looking to effectively draw in local or regional clients since they concentrate on geographic targeting and mobile users to generate local traffic, foot traffic and leads.",
          },
          {
            image: "/imgs/services/sem/icon-1-4.png",
            title: "eCommerce SEM",
            description:
              "We assist online retailers in increasing sales using Google Shopping Ads, smart remarketing and customized methods that expose your goods to consumers who are actively looking to buy.",
          },
          {
            image: "/imgs/services/sem/icon-1-5.png",
            title: "Landing Page Optimization",
            description:
              "We create quick, mobile-first landing pages that complement your advertisements, use compelling content and obvious calls to action to enhance user experience and increase conversion rates.",
          },
          {
            image: "/imgs/services/sem/icon-1-6.png",
            title: "Remarketing / Retargeting Ads",
            description:
              "We use customized online advertisements to re-engage past visitors, keeping your brand at the top of consumers' minds and motivating them to come back and finish their purchase or inquiry.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Search Engine Marketing?"
        paragraph="We provide full support, transparent pricing and real results that enable your organization to expand  without misunderstanding. We make performance marketing easy, honest and successful."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-53.png",
            title: " Transparent Pricing With No Hidden Costs",
            description:
              "We provide transparent pricing with no unclear sentences or hidden fees.  You're always aware of the costs and how they help you achieve your company plans.",
          },
          {
            image: "/imgs/circle/circle-icon-54.png",
            title: "No Contracts, Only Proven Results",
            description:
              "No long-term contracts here. We believe in building trust by delivering real results. Stay with us because it works, not because you’re stuck in an agreement.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-55.png",
            title: "Dedicated Expert With Real-Time Insights",
            description:
              "You receive an invested professional that understands the goals, proactively optimizes campaigns and offers clear findings through an easy to use dashboard.",
          },
          {
            image: "/imgs/circle/circle-icon-56.png",
            title: "Free Audits And 24/7 Support",
            description:
              "We provide you with professional insights and round-the-clock help to keep your campaigns operating efficiently and successfully. We also offer free audits, keyword research and 24/7 monitoring.",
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
            question: " How soon can I expect results from SEM campaigns?",
            answer:
              "Results from SEM can start appearing within days of launching your campaign. While immediate traffic is typical, consistent optimization over a few weeks ensures better performance and return on investment.",
          },
          {
            question: "What platforms do you use for SEM?",
            answer:
              "We primarily use Google Ads and Microsoft Advertising (Bing Ads), depending on your target audience and goals. These platforms offer broad reach and advanced tools for performance tracking and ad customization.",
          },
          {
            question:
              "Do you manage everything, or will I need to be involved?",
            answer:
              "We offer full-service SEM management, including keyword research, ad creation, bidding strategy, and performance optimization. You're always informed and involved in strategy decisions, but we handle the heavy lifting.",
          },
          {
            question: "How is success measured in your SEM campaigns?",
            answer:
              "Success is measured through key performance indicators (KPIs) such as click-through rate (CTR), conversion rate, cost per acquisition (CPA), and return on ad spend (ROAS). We provide regular, transparent reports.",
          },
          {
            question: "Can SEM work for small or local businesses?",
            answer:
              "Absolutely. SEM is highly scalable and can be geo-targeted to reach customers in specific cities or regions. This makes it a powerful tool for local businesses to compete and grow their customer base.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
