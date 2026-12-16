import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/search-engine-optimization" },
  title: " Increase Sales & Revenue with Proven SEO Consulting Services",
  description:
    "Grow with Crescentic Digital, a trusted SEO consulting agency. From in-depth audits to content and link building, we help boost rankings and conversions.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/search-engine-optimization",
  },
  keywords: [
    "SEO Consulting Services",
    "SEO development services",
    "SEO consulting agency",
    "SEO strategy development",
    "SEO audits",
    "ecommerce SEO",
    "SEO optimization",
    "SEO content strategy",
    "Link building",
    "SEO for website redesign",
    "SEO reporting",
  ],
};

import React from "react";
import ServicesBanner from "@/app/components/global-components/services-banner/servicesbanner";
import TwoColumnSection from "@/app/components/global-components/two-column/twocolumn";
import InlineBoxes from "@/app/components/global-components/inline-boxes/inlineboxes";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import OrangeBar from "@/app/components/global-components/counter/Orangebar";
import CaseStudyBanner from "@/app/components/case-study-sec/casestudy";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import Slider from "@/app/components/global-components/white-slider/slider1";
import GalaxySection from "@/app/components/global-components/galaxy-section/galaxysection";

export default function SearchEngineOptimization() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Increase Sales & Revenue with Proven SEO Consulting Services"
        paragraph="Grow traffic, increase conversions, and drive real revenue growth with Crescentic Digital’s expert SEO consulting services."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-11-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our SEO Development Services "
        paragraph="Crescentic Digital’s SEO Development Services boost your online visibility with strategic keyword research, on-page SEO, technical fixes and powerful link-building that drives results."
        imageSrc="/imgs/services/img-11-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/seo/icon-1-1.png",
            title: "SEO Strategy Development",
            description:
              "Struggling to climb search results? Our SEO strategy development helps you outrank competitors and drive scalable growth with targeted solutions customized to meet your unique business goals.",
          },
          {
            image: "/imgs/services/seo/icon-1-2.png",
            title: "Technical SEO Audits",
            description:
              "Uncover what’s slowing your site down. We conduct thorough technical SEO audits to fix hidden issues affecting site speed, mobile-friendliness, indexing and overall website performance.",
          },
          {
            image: "/imgs/services/seo/icon-1-4.png",
            title: "eCommerce SEO",
            description:
              "Turn clicks into customers with optimized eCommerce SEO. From product page structure to keyword targeting and site hierarchy, we help online stores attract traffic and boost conversions.",
          },
          {
            image: "/imgs/services/seo/icon-1-5.png",
            title: "Local SEO Optimization",
            description:
              "Capture attention from nearby customers. Our local SEO optimization services enhance your presence on Google Business, improve local keyword targeting and generate reviews to grow foot traffic.",
          },
          {
            image: "/imgs/services/seo/icon-1-6.png",
            title: "SEO Content Strategy ",
            description:
              "Create content that ranks and connects with your audience through our smart SEO content strategy, combining search intent, keyword mapping and content insights to boost traffic",
          },
          {
            image: "/imgs/services/seo/icon-1-6.png",
            title: "Link Building Strategy",
            description:
              "Enhance your domain authority with ethical link building strategies. We offer outreach, guest posting, and industry backlinks to improve credibility, rankings, and long-term SEO growth.",
          },
          {
            image: "/imgs/services/seo/icon-1-6.png",
            title: "SEO for Website Redesign",
            description:
              "Confidently redesign your website without losing rankings. Our expert SEO for website redesign services offer redirects, audits, and optimization to protect rankings during site transitions.",
          },
          {
            image: "/imgs/services/seo/icon-1-6.png",
            title: "SEO Reporting Services",
            description:
              "Make smart decisions with our clear SEO reporting that tracks rankings, competitor data and conversions to refine strategy and deliver measurable growth every month.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital as Your SEO Consulting Agency?"
        paragraph="Looking for an SEO consulting agency that delivers real growth? Crescentic Digital blends data, strategy, and proven results to help your business rank higher, grow faster and thrive online."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-49.png",
            title: "Over 10 Years of SEO Experience",
            description:
              "With over a decade of proven success, Crescentic Digital offers powerful SEO consulting services customized for startups, enterprises and global brands, driving performance through innovation, expertise and deep search optimization.",
          },
          {
            image: "/imgs/circle/circle-icon-50.png",
            title: "Google-Compliant, Algorithm-Safe Practices",
            description:
              "As a leading SEO consulting agency, we use proven white-hat strategies and algorithm-safe methods to protect your rankings, avoid penalties and drive long-term, sustainable search visibility.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-51.png",
            title: "Growth Strategy Backed by Research",
            description:
              "Every move we make is backed by data. Our team builds your SEO strategy development using trends, competitor analysis and user intent to attract the right audience and boost growth.",
          },
          {
            image: "/imgs/circle/circle-icon-52.png",
            title: "Track Performance, Measure Real ROI",
            description:
              "Know exactly how your SEO performs. With detailed monthly SEO reporting, Crescentic Digital tracks rankings, traffic and conversions to show what’s working and how it drives measurable business growth.♣",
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
            question: "How does an SEO consulting agency help businesses grow?",
            answer:
              "Our SEO Consulting Services uncover what’s holding your site back and apply tailored strategies like technical fixes, content planning and analytics to increase traffic, boost visibility and drive real business growth.",
          },
          {
            question:
              "Can your SEO consulting services guarantee first-page rankings?",
            answer:
              "No agency can guarantee first-page results, but our expert-driven approach uses smart keyword targeting, SEO optimization and strong content to consistently improve your rankings and help your business gain more visibility.",
          },
          {
            question:
              "How long does it take to see results from SEO consulting?",
            answer:
              "While some wins are instant, long-term success takes time. With tactics like keyword mapping, content creation and link building, results usually show in 3 to 6 months depending on competition.♣",
          },
          {
            question: "What industries do you specialize in for SEO consulting?",
            answer:
              "We work with B2B, SaaS and retail brands, delivering focused ecommerce SEO strategies that improve product visibility, bring in targeted traffic and convert visitors into loyal customers across your digital storefront.",
          },
          {
            question: " Will my team need to make changes to our website?",
            answer:
              "Yes, for best results. Our experts recommend updates like content improvements, technical fixes, or complete SEO for website redesign to ensure your site runs better, ranks higher, and converts faster.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
