import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/squarespace-development" },
  title:
    "Online Success with Squarespace Development | Crescentic Digital",
  description:
    "Discover how our Squarespace development services transform your brand with beautiful design, flawless performance, and powerful features for growth.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/squarespace-development",
  },
  keywords: [
    "squarespace services ",
    "squarespace development",
    "squarespace website design",
    "squarespace seo ",
    "squarespace store",
    "squarespace template ",
    "squarespace mobile optimization",
    "squarespace app",
    "squarespace migration",
    "squarespace website maintenance",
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

export default function BigCommerceDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Unlock Online Success with Squarespace Development Services"
        paragraph="Discover how our Squarespace development services transform your brand with beautiful design, flawless performance, and powerful features for growth."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-24-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Squarespace Services"
        paragraph="Experience end-to-end Squarespace services, from website design and SEO to migration and maintenance, building scalable, user-friendly websites that drive growth and keep customers engaged."
        imageSrc="/imgs/services/img-24-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/squarespace/icon-1-1.png",
            title: "Squarespace Website Design",
            description:
              "Want a website that stands out? Our Squarespace website design service builds responsive, modern sites that reflect your brand, ensuring stunning visuals, simple navigation, and user-focused experiences that drive lasting results.",
          },
          {
            image: "/imgs/services/squarespace/icon-1-2.png",
            title: "Squarespace SEO Optimization",
            description:
              "Ready to get noticed online? Our Squarespace SEO services optimize your content, keywords, and site structure, helping your website rank higher on search engines, attract more visitors, and drive sustainable, long-term organic growth.",
          },
          {
            image: "/imgs/services/squarespace/icon-1-3.png",
            title: "Squarespace Store Setup",
            description:
              "Sell smarter online. We provide a secure and user-friendly Squarespace store featuring optimized product pages, smooth checkout, and safe payments, ensuring seamless shopping experiences that boost sales, build trust, and increase customer satisfaction.",
          },
          {
            image: "/imgs/services/squarespace/icon-1-4.png",
            title: "Template Customization",
            description:
              "Need a site that matches your brand? Our Squarespace template customization delivers unique layouts, styling, and features, creating a professional, atrtactive website aligned with business goals and customer expectations.",
          },
          {
            image: "/imgs/services/squarespace/icon-1-5.png",
            title: "Mobile Optimization",
            description:
              "Win customers on the go. Our Squarespace mobile optimization makes sure that your website loads fast and looks flawless across all devices, providing every visitor with the best experience through expert Squarespace development services.",
          },
          {
            image: "/imgs/services/squarespace/icon-1-6.png",
            title: "Squarespace Migration Services",
            description:
              "Switch without stress. Our Squarespace migration services securely move your website from Wix, WordPress, or Shopify, guaranteeing zero data loss, minimal downtime, and a smooth, hassle-free transfer every time.",
          },
          {
            image: "/imgs/services/squarespace/icon-1-7.png",
            title: "Squarespace App Integration",
            description:
              "Want to expand your site’s features? We integrate essential Squarespace apps, plugins, and APIs like booking tools and payment gateways for smooth performance, reliable functionality, and enhanced business efficiency.",
          },
          {
            image: "/imgs/services/squarespace/icon-1-8.png",
            title: "Website Maintenance",
            description:
              "Worried about keeping your site updated? With Squarespace website maintenance, we handle updates, performance monitoring, and security checks, ensuring your site stays secure, optimized, and reliable for long-term success.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Squarespace Development"
        paragraph="Looking for expert Squarespace Development that drives growth? With our design, long-term support, and proven services, we deliver scalable websites built for business goals, performance, and exceptional customer experiences."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-96.png",
            title: "Proven Squarespace Design Expertise",
            description:
              "With years of hands-on experience, our team delivers exceptional Squarespace website design, creating responsive, visually stunning websites that represent your brand, engage visitors, and provide smooth navigation for better user satisfaction and business growth.",
          },
          {
            image: "/imgs/circle/circle-icon-97.png",
            title: "SEO That Drives Results",
            description:
              "Our experts implement strategic Squarespace SEO techniques to boost rankings, attract more traffic, and increase visibility, helping your website reach the right audience while ensuring long-term growth through professional Squarespace development services.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-98.png",
            title: "Build Smarter Online Stores",
            description:
              "We craft a fully functional Squarespace store designed for ease of use, secure payments, and optimized product pages, providing seamless shopping experiences that boost sales, enhance trust, and encourage repeat customers.",
          },
          {
            image: "/imgs/circle/circle-icon-99.png",
            title: "Tailored Templates for Your Brand",
            description:
              "Our team customizes Squarespace template to match your unique style, brand identity, and business goals, creating professional, visually appealing websites that deliver an engaging experience while keeping your site fully functional and scalable.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="What People Ask Frequently"
        faqs={[
          {
            question:
              "How can Crescentic Digital enhance my existing Squarespace website?",
            answer:
              "Crescentic Digital improves your current website by optimizing design, performance, and features. We also provide Squarespace website maintenance, ensuring your site stays updated, secure, and fully functional for growth and user engagement.",
          },
          {
            question:
              "How long does it take Crescentic Digital to build a new Squarespace website?",
            answer:
              "Development time depends on features and complexity. Crescentic Digital guarantees timely delivery with a structured approach, including planning, design, coding, and testing, while maintaining high-quality standards and smooth Squarespace mobile optimization.",
          },
          {
            question:
              "Can Crescentic Digital integrate additional tools into my Squarespace site?",
            answer:
              "Yes, Crescentic Digital integrates third-party tools, plugins, and services for bookings, payments, or analytics. Our expert Squarespace app integrations ensure seamless performance, enhanced functionality and improved user experience through Squarespace development services.",
          },
          {
            question:
              "Is it possible to migrate my website to Squarespace with Crescentic Digital?",
            answer:
              "Absolutely. Crescentic Digital offers secure Squarespace migration services from platforms like WordPress, Wix, or Shopify, ensuring minimal downtime, zero data loss, and a smooth, stress-free transition tailored to your business needs.",
          },
          {
            question:
              "Why should I choose Crescentic Digital for Squarespace development services?",
            answer:
              "Crescentic Digital delivers expert design, development, and long-term support. We focus on creating responsive, scalable websites that meet your goals, with reliable Squarespace website maintenance and ongoing guidance for lasting results.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
