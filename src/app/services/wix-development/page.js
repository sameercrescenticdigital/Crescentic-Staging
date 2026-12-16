import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/wix-development" },
  title:
    "Grow Online Faster with WIX Development Services | Crescentic Digital",
  description:
    "Grow with Crescentic Digital’s WIX SEO and app integrations. We build scalable websites that attract visitors, boost sales, and deliver results.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/wix-development",
  },
  keywords: [
    "wix development services ",
    "wix services",
    "wix web development ",
    "wix website design ",
    "wix seo",
    "wix store ",
    "wix app  ",
    "wix template ",
    "wix landing pages",
    "wix mobile ",
    "wix website maintenance",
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
        heading="Grow Online Faster with Expert WIX Development Services"
        paragraph="Transform your business using expert WIX development services that deliver stunning design, smooth performance and powerful features for lasting growth."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-23-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our WIX Services"
        paragraph="From design and customization to ongoing support, our WIX services create modern, scalable and user-friendly websites that boost your online presence and keep customers happy."
        imageSrc="/imgs/services/img-23-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/wix/icon-1-1.png",
            title: "WIX Website Design",
            description:
              "Want a website that truly stands out? Our WIX website design services craft visually appealing, user-friendly websites that reflect your brand. With custom layouts and engaging visuals, we deliver an impressive online presence that attracts, retains and converts visitors consistently.",
          },
          {
            image: "/imgs/services/wix/icon-1-2.png",
            title: "WIX SEO Optimization",
            description:
              "Struggling to rank higher on Google? We provide tailored WIX SEO solutions to improve your website’s search rankings. From on-page optimization to performance tweaks, we make your site discoverable, fast and aligned with search engine requirements.",
          },
          {
            image: "/imgs/services/wix/icon-1-3.png",
            title: "WIX Template Customization",
            description:
              "Why settle for ordinary templates? We transform a pre-built WIX template into fully branded websites with custom colors, layouts, and features. Our customization allows your site to feel unique and aligned with your business goals through expert WIX development services.",
          },
          {
            image: "/imgs/services/wix/icon-1-4.png",
            title: "WIX Landing Pages",
            description:
              "Ready to convert more visitors into customers? We design high-performing WIX landing pages that drive conversions and generate leads. With clean layouts, persuasive messaging, and optimized visuals, we create pages that inspire action and achieve measurable results.",
          },
          {
            image: "/imgs/services/wix/icon-1-5.png",
            title: "WIX Store Setup",
            description:
              "Your online shop deserves the best start. Our WIX store setup includes seamless product integration, secure payment gateways, and responsive layouts. We make sure your online shop runs smoothly, delivering a streamlined shopping experience for customers everywhere.",
          },
          {
            image: "/imgs/services/wix/icon-1-6.png",
            title: "WIX Mobile Optimization",
            description:
              "Mobile users expect speed and simplicity. Our WIX mobile optimization provides responsiveness and usability across all devices. This allows customers to enjoy a seamless browsing experience, improving engagement and overall satisfaction effectively.",
          },
          {
            image: "/imgs/services/wix/icon-1-7.png",
            title: "WIX App Integration",
            description:
              "Enhance your website with powerful tools. We integrate powerful third-party WIX app solutions and APIs for enhanced functionality. From payments to automation, we guarantee smooth operations that improve overall website performance and usability.",
          },
          {
            image: "/imgs/services/wix/icon-1-8.png",
            title: "WIX Website Maintenance",
            description:
              "Peace of mind starts here. Our WIX website maintenance services include updates, backups, security checks, and bug fixes. We keep your website secure, reliable, and optimized, ensuring long-term success and peace of mind for clients.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for WIX Web Development"
        paragraph="WIX web development with us means long-term support, clear strategies and expert solutions. Our agency builds functional, engaging and scalable websites tailored to achieve your business goals successfully."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-92.png",
            title: "Proven Success with WIX Projects",
            description:
              "With years of hands-on experience, we’ve delivered successful WIX projects across multiple industries. Our proven expertise in WIX website design ensures fast, reliable, and professional websites that help businesses grow stronger online.",
          },
          {
            image: "/imgs/circle/circle-icon-93.png",
            title: "User-Friendly Designs That Convert",
            description:
              "We focus on designing websites that look great and are simple to use. With clear navigation, engaging layouts, smooth performance, and strong WIX SEO, our sites keep visitors happy and encourage conversions.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-94.png",
            title: "Scalable Solutions for Growth",
            description:
              "Your business needs a website that grows with you. Our WIX development services include scalable WIX store solutions, flexible features, and modern functionality, keeping your site future-ready and easy to expand.",
          },
          {
            image: "/imgs/circle/circle-icon-95.png",
            title: "Communication You Can Trust",
            description:
              "We believe in transparency every step of the way. With frequent updates, honest feedback, and seamless WIX app integrations, we make sure your project is stress-free and aligned with your business goals.",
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
            question: "Why should I choose WIX over WordPress?",
            answer:
              "Choosing WIX over WordPress gives you simplicity, flexibility, and faster setup. Crescentic Digital helps you customize WIX templates, making your site professional, user-friendly, and easy to manage without technical headaches.",
          },
          {
            question:
              "How long does Crescentic Digital take to finish a WIX project?",
            answer:
              "Project timelines depend on features and complexity. Crescentic Digital usually delivers within weeks, ensuring quality work. From simple websites to advanced WIX landing pages, our process is efficient, transparent, and goal-driven.",
          },
          {
            question: "What is the cost of starting a WIX development project?",
            answer:
              "The cost depends on design needs, features, and business goals. Crescentic Digital offers flexible pricing while ensuring quality. From basic sites to advanced WIX mobile solutions, we balance affordability and performance.",
          },
          {
            question:
              "Does Crescentic Digital provide WIX support and maintenance?",
            answer:
              "Yes, we provide ongoing WIX website maintenance that includes updates, backups, security, and fixes. Crescentic Digital guarantee that your website stays reliable, secure, and optimized so your business enjoys smooth, long-term online success with our WIX development services.",
          },
          {
            question:
              "Does Crescentic Digital frequently communicate with clients?",
            answer:
              "Absolutely. We keep clients updated with transparent communication and regular progress checks. Whether you’re building stores, apps, or custom pages, Crescentic Digital guarantees smooth collaboration so you’re always confident about project direction.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
