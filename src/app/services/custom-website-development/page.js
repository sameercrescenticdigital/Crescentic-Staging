import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/custom-website-development" },
  title: "Smart, Scalable Custom Web Development Services That Deliver",
  description:
    " Maximize your growth with Crescentic Digital’s custom web development. Get fast, scalable and tailored websites that enhance your brand and drive real results.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/custom-website-development",
  },
  keywords: [
    "Custom web development services ",
    "Cross-Platform Apps",
    "Custom web development services",
    "Custom web development",
    "front end development",
    "back end development",
    "full stack development",
    "cms development",
    "custom ecommerce development",
    "api integrations ",
    "website maintenance",
    "website migrations",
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
import Slider from "@/app/components/global-components/white-slider/slider1";
import GalaxySection from "@/app/components/global-components/galaxy-section/galaxysection";

export default function CustomWebsiteDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Smart, Scalable Custom Web Development Services That Deliver"
        paragraph="Transform your digital presence with custom web development services that offer tailored functionality, seamless user experiences and lasting impact."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-2-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Custom web development services"
        paragraph="Bring your vision to life with our custom web development services including front-end, back-end development to maintenance and website migration tailored to your business needs."
        imageSrc="/imgs/services/img-2-1.avif"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/web-development/icon-1-1.png",
            title: "Custom Front End Development",
            description:
              "Unresponsive layouts ruin the user experience. Our custom front end development with HTML, CSS and JavaScript using React or Vue.js creates fast, responsive interfaces that keep users engaged and satisfied.",
          },
          {
            image: "/imgs/services/web-development/icon-1-2.png",
            title: "Custom Back End Development",
            description:
              "Poor backend performance can cost conversions. Our custom back end development with Node.js, PHP or Laravel ensures scalability, keeping your website strong, stable, and built for growth.",
          },
          {
            image: "/imgs/services/web-development/icon-1-3.png",
            title: "Custom Full Stack Development",
            description:
              "Disjointed development leads to delays. We provide seamless full stack development, combining powerful front-end and back-end solutions for a faster, custom-built website that enhances user satisfaction.",
          },
          {
            image: "/imgs/services/web-development/icon-1-4.png",
            title: "Custom CMS Development",
            description:
              "Generic CMS platforms limit flexibility. Our custom CMS development with WordPress, Drupal or headless options simplifies content control, boosts efficiency and delivers a tailored backend that matches your content strategy and goals.",
          },
          {
            image: "/imgs/services/web-development/icon-1-5.png",
            title: "Custom Ecommerce Development",
            description:
              "Tired of abandoned carts or slow checkouts? Our custom ecommerce development creates fast stores with smooth navigation, one-click payments and mobile-first design to maximize conversions.",
          },
          {
            image: "/imgs/services/web-development/icon-1-4.png",
            title: "Custom API Integrations",
            description:
              "Disconnected systems cause data chaos. We build custom API integrations that connect CRMs, apps and payment systems, making your website smarter, more efficient and easier to manage across platforms.",
          },
          {
            image: "/imgs/services/web-development/icon-1-4.png",
            title: " Custom Website Maintenance",
            description:
              "Outdated websites risk crashes and slowdowns. Our custom website maintenance includes updates, bug fixes, backups and security checks to keep everything running smoothly.",
          },
          {
            image: "/imgs/services/web-development/icon-1-4.png",
            title: " Custom Website Migrations",
            description:
              "Website migrations can be tricky. We ensure seamless custom migrations by preserving SEO, design and content without downtime or data loss so your users experience a smooth and uninterrupted transition.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading=" Why Choose Crescentic Digital for Custom Web Development?"
        paragraph="At Crescentic Digital, we don’t just build websites. Our custom web development delivers stunning design, smart functionality, and performance that boost your brand’s growth."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-5.png",
            title:
              "Custom Design for Shopify, Magento, WooCommerce, and BigCommerce",
            description:
              "Your store deserves more than a generic layout. With expert front end development, we craft pixel-perfect designs that reflect your brand, engage users instantly and perform flawlessly on every leading eCommerce platform.",
          },
          {
            image: "/imgs/circle/circle-icon-6.png",
            title: "Integrated SEO + CRO Strategy",
            description:
              "We combine SEO and CRO into every build. With robust back-end development, we build lightning-fast, secure websites that boost rankings, attract visitors, and turn clicks into long-term customers.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-7.png",
            title: "Dedicated Project Manager",
            description:
              "Enjoy total clarity throughout your journey. With our full stack development expertise, your dedicated manager ensures front-end and back-end work together smoothly to deliver a powerful and cohesive solution tailored to your goals.",
          },
          {
            image: "/imgs/circle/circle-icon-8.png",
            title: " Proven Increase in Conversions & Traffic",
            description:
              "Say goodbye to static sites. Our custom web development services give you full control over your content while enhancing performance to boost organic traffic, increase user engagement, and drive consistent conversion growth.",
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
              "What makes Crescentic Digital’s custom web development different from others?",
            answer:
              "We don’t use cookie-cutter solutions. Crescentic Digital builds custom websites that combine design, functionality and performance. Each site is crafted to match your brand, engage users and deliver measurable growth across all platforms.",
          },
          {
            question:
              "Which platforms do you support for custom ecommerce development?",
            answer:
              "We design and develop ecommerce stores for Shopify, Magento, WooCommerce and BigCommerce. Each platform is built for stunning visuals, seamless navigation and conversion-focused functionality to help your online store scale successfully.",
          },
          {
            question:
              " Can you migrate my existing website without affecting SEO?",
            answer:
              "Absolutely. Our custom website migrations preserve your SEO rankings, design, and content while ensuring zero downtime or data loss. You get a smooth and uninterrupted transition to a better-performing platform.",
          },
          {
            question:
              "Do you provide ongoing support after the website launch?",
            answer:
              "Yes. Our custom website maintenance includes regular updates, bug fixes, backups, and security checks to keep your website fast, secure, and performing its best long after the initial launch.",
          },
          {
            question:
              "How long does it take to complete a custom web development project?",
            answer:
              "Project timelines for our custom web development services vary based on complexity, but most websites are completed within weeks. You’ll get clear milestones, regular updates, and a dedicated project manager who keeps everything on track and stress-free from start to finish.cls",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
