import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/search-engine-marketing" },
  title: "Maximize ROI With Expert Search Engine Marketing Services",
  description:
    "Unlock higher traffic and ROI with Crescentic Digital’s SEM services. As a reliable search engine marketing agency, we design expert campaigns that fuel growth.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/search-engine-marketing",
  },
  keywords: [
    "Search Engine Marketing services ",
    "SEM services",
    "search engine marketing agency",
    " PPC Campaign Management",
    "Google Ads Managemen",
    "keyword research",
    " display advertising",
    "remarketing campaigns",
    "search ads ",
    "landing page optimization",
    "competitor analysis",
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

export default function SearchEngineMarekting() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Maximize ROI With Expert Search Engine Marketing Services"
        paragraph="Ready to dominate search results? Fuel growth and visibility with Crescentic Digital’s search engine marketing services that deliver real results."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-12-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading=" Our SEM Services"
        paragraph="Struggling to stand out online? Our SEM services combine PPC, search ads, display, keyword research and remarketing to boost your online presence and revenue."
        imageSrc="/imgs/services/img-12-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/sem/icon-1-1.png",
            title: "PPC Campaign Management",
            description:
              "Maximize your ROI with our expert PPC campaign management. From smart bidding to targeted ads and A/B testing, we reduce budget waste and deliver high-converting, data-driven advertising strategies.",
          },
          {
            image: "/imgs/services/sem/icon-1-2.png",
            title: "Google Ads Management",
            description:
              "Drive real results with our Google Ads management. We optimize campaign structure, boost Quality Scores, cut ad costs and deliver consistent traffic with high-impact visibility on your website.",
          },
          {
            image: "/imgs/services/sem/icon-1-3.png",
            title: "Keyword Research & Strategy",
            description:
              "Every successful campaign begins with smart keyword research. We uncover high-performing search terms, analyze gaps and create data-backed strategies that align with user intent and drive valuable clicks.",
          },
          {
            image: "/imgs/services/sem/icon-1-4.png",
            title: "Display Advertising",
            description:
              "Put your brand front and center with engaging display advertising. We design visually stunning ads that boost reach, grow awareness and maintain brand visibility across Google’s Display Network.",
          },
          {
            image: "/imgs/services/sem/icon-1-5.png",
            title: "Remarketing Campaigns",
            description:
              "Bring visitors back with targeted remarketing campaigns. We re-engage users who have shown interest, using persuasive ad creatives and smart placements that turn missed opportunities into paying customers.",
          },
          {
            image: "/imgs/services/sem/icon-1-6.png",
            title: "Search Ads",
            description:
              "Win attention at the right moment with powerful search ads. Our geo-targeted, high-intent campaigns connect your business with local customers actively searching for your products or services.",
          },
          {
            image: "/imgs/services/sem/icon-1-3.png",
            title: "Landing Page Optimization",
            description:
              "Increase conversions with strategic landing page optimization. We enhance speed, design and messaging to match visitor expectations and guide users seamlessly from ad click to final conversion.",
          },
          {
            image: "/imgs/services/sem/icon-1-2.png",
            title: " Competitor Analysis",
            description:
              "Outsmart the competition with deep insights from our team. Our competitor analysis reveals competitor strategies and enhances your ad performance to give you a competitive edge.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital as Your Search Engine Marketing Agency?"
        paragraph="As a trusted search engine marketing agency, Crescentic Digital delivers real results through expert support, smart strategies and transparent execution that helps your business grow with clarity."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-53.png",
            title: " Transparent Pricing With No Hidden Costs",
            description:
              "No guesswork or hidden fine print. Our Search Engine Marketing services offer clear, upfront pricing so you know exactly what you’re investing in and how it powers real marketing performance.",
          },
          {
            image: "/imgs/circle/circle-icon-54.png",
            title: "No Contracts, Only Proven Results",
            description:
              "We don’t trap you in long-term contracts. Our SEM services deliver real results that earn your trust, giving you genuine reasons to stay based on performance, not obligation.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-55.png",
            title: "Dedicated Expert With Real-Time Insights",
            description:
              "You get more than just reports. With expert-led Ads Management, our team uses real-time data to actively optimize campaigns for stronger reach, faster results and measurable success.",
          },
          {
            image: "/imgs/circle/circle-icon-56.png",
            title: "Free Audits And 24/7 Support",
            description:
              "Get free audits, round-the-clock support, and ongoing campaign monitoring. Our team pairs 24/7 assistance with powerful keyword research to keep your strategy sharp, competitive, and always performance-ready.",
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
              "How can Search Engine Marketing services improve my online presence?",
            answer:
              "Our Search Engine Marketing services help your business appear at the top of search results, using tailored campaigns to attract high-intent visitors and drive instant traffic that converts into measurable growth.",
          },
          {
            question:
              " What platforms are included in your PPC Campaign Management?",
            answer:
              "Our PPC Campaign Management spans Google, Bing and social media, combining strategic placements with precise targeting to ensure your ads reach the right audience at the right time for maximum impact.",
          },
          {
            question: "How do you track the success of an SEM campaign?",
            answer:
              "We measure performance using real-time analytics, focusing on metrics like conversions and ad engagement, then use smart competitor analysis to adjust strategies and outperform others in your industry with confidence.",
          },
          {
            question: "Can I use SEM services alongside my SEO strategy?",
            answer:
              "Definitely. We align paid campaigns with SEO through deep keyword research, ensuring your brand appears where it matters most and reaches customers actively searching for your products or services.",
          },
          {
            question: "Can you help if I’m new to Google Ads?",
            answer:
              "Yes. Our Google Ads Management experts handle everything from setup to targeting, guiding you through every step to launch high-performing ads that deliver fast, focused results without confusion or stress.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
