export const metadata = {
  title: "Custom WordPress Development | SEO-Optimized WordPress Sites",
  description:
    "From themes and plugins to WooCommerce and performance optimization, we deliver custom WordPress solutions that scale.",
  keywords: [
    "WordPress development",
    "custom WordPress themes",
    "WooCommerce",
    "WordPress SEO",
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
        heading="Drive Growth with Custom WordPress"
        paragraph="Utilize our WordPress development services to create an adaptable website with limitless customisation, plugins and SEO optimisation."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-5-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our Custom WordPress Development Services"
        paragraph="Our WordPress development agency hires hardworking staff, including WordPress developers, UX/UI designers, and digital marketing managers. We do our best to serve our clients with the best possible team."
        imageSrc="/imgs/services/img-5-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/wordpress/icon-1-1.png",
            title: "WordPress Website Design",
            description:
              "We design flexible, user-friendly WordPress websites that increase consumer interaction by choosing themes and modifying designs to represent your business.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-2.png",
            title: "WooCommerce Development",
            description:
              "We create scalable WooCommerce eCommerce websites that effectively handle orders, payments and items while guaranteeing smooth connection and a positive client experience.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-3.png",
            title: "API & Third-Party Integrations",
            description:
              "We include third-party APIs, such as social network feeds and payment processors, to improve user engagement with other platforms and the functioning of your website.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-4.png",
            title: "WordPress Plugin Development",
            description:
              "To add essential functionality like shopping carts, user logins and contact forms, we create unique plugins that ensure flawless compatibility, security and speed throughout your WordPress website.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-5.png",
            title: "SEO Optimization & Marketing",
            description:
              "By concentrating on content and structure and utilizing tools like Yoast SEO to generate organic traffic, our SEO specialists optimize your WordPress website for increased search engine exposure.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-4.png",
            title: "Performance & Security",
            description:
              "We improve the efficiency, speed and mobile optimization of websites while putting SSL certificates, backups and security measures in place to guarantee seamless, secure operation.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Custom WordPress Development Process"
        sectionParagraph="Our WordPress web development process is tailored to your needs and business goals. We keep in mind that during the project, we interact with you and keep you updated on each move."
        cards={[
          {
            number: "01",
            title: "Discovery & Strategic Planning",
            description:
              "We start by learning about your goals, then we establish a clear plan that directs each step of the WordPress design and development process to guarantee that it is in line with your corporate goals.",
          },
          {
            number: "02",
            title: "UX/UI Design That Converts",
            description:
              "We develop user-friendly designs that accurately represent your brand.  After your confirmation, we move forward with development, making sure the design improves user engagement and encourages conversions right away.",
          },
          {
            number: "03",
            title: "Custom Themes & Plugin ",
            description:
              "We create unique themes and strong plugins that are suited to your particular company requirements. We add elements that improve the functioning of your website and make sure it runs smoothly and supports your goals.",
          },
          {
            number: "04",
            title: "Performance & Security Testing",
            description:
              "To guarantee a seamless, safe user experience, we carry out thorough testing for performance, stability and security to make sure your website runs effectively, stays quick and is protected from any dangers.",
          },
          {
            number: "05",
            title: "Content Migration & Integration",
            description:
              "While maintaining data structure and integrity, we guarantee a smooth content conversion to WordPress.  Our staff effortlessly integrates all material, preserving uniformity and enhancing the user interface for enhanced use.",
          },
          {
            number: "06",
            title: "Ongoing Maintenance & Support",
            description:
              "to maintain your WordPress website safe, operational and optimized after launch, we offer continuing support and upgrades that will enable your company to successfully adapt and expand.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Magento Development?"
        paragraph="Expertly built, performance-driven Magento solutions tailored for growth-focused businesses."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-17.png",
            title: "Expertise & Experience",
            description:
              "With years of experience in WordPress development, our team has successfully delivered diverse projects across industries from simple landing pages to complex multisite ecosystems. We combine creative design with solid technical execution.",
          },
          {
            image: "/imgs/circle/circle-icon-18.png",
            title: "Tailored Solutions",
            description:
              "No two businesses are the same neither are our solutions. We craft bespoke WordPress websites tailored to your brand, goals, and functionality needs, whether you're a startup, growing business, or large enterprise.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-19.png",
            title: "SEO & Performance Focus",
            description:
              "Our WordPress sites are built with speed and visibility in mind. We follow SEO best practices, optimize page load times, and ensure your website is ready to rank and ready to convert.",
          },
          {
            image: "/imgs/circle/circle-icon-20.png",
            title: "Security & Scalability",
            description:
              "From firewall configurations to plugin management and user role controls, we build secure websites that grow with your business. Our scalable architecture ensures you're always prepared for future traffic and feature expansion.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question:
              "Will my WordPress website be SEO-optimized and mobile-friendly?",
            answer:
              "Yes! We will implement both basic and advanced SEO best practices to get your site ranked in the top 10 websites of Google. Your site will be mobile-friendly as well, and we will take care of your website's design in a way that crawls and indexes the mobile version first.",
          },
          {
            question: "Is WordPress offered in my language?",
            answer:
              "There is no fixed answer! As of now, there are 169 local WordPress languages. But only 10 languages are fully translated and up to date. This means the admin dashboard, settings, menus, etc., are fully available in those languages. You can visit the WordPress Polyglots page for your language confirmation. At WordPress Polyglots, you can have a discussion and can get your language if not available.",
          },
          {
            question:
              "What’s included in your custom WordPress development service?",
            answer:
              "Our service covers everything from initial strategy and UX design to custom theme and plugin development, performance optimization, and post-launch support. We tailor every project to meet your business goals and technical requirements.",
          },
          {
            question: "How do I add new features to WordPress?",
            answer:
              "You can integrate a lot of functionality and features to your WordPress site using plugins and APIs. For API, you need to hire website developers as you directly cannot add them in your WordPress site. For plugins, just install and configure the plugin settings.",
          },
          {
            question:
              "Can you redesign my current WordPress site or improve its performance?",
            answer:
              "Absolutely. We can refresh your site’s design, streamline the user experience, and optimize both backend and frontend performance.",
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
