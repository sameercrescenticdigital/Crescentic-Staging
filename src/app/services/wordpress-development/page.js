import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/wordpress-development" },
  title: "Transform Your Website with WordPress Development Services",
  description:
    "Work with a certified WordPress agency you can trust. Our expert WordPress Services cover development, design, security, smooth migration and ongoing support.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/wordpress-development",
  },
  keywords: [
    "WordPress Services",
    "Wordpress website development",
    "Wordpress website design",
    "Wordpress theme customization",
    "Wordpress api integration",
    "Wordpress ecommerce solutions",
    "Wordpress plugin development ",
    "Wordpress seo optimization",
    "Wordpress security",
    "Wordpress migration♣",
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

export default function WordPressDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Transform Your Website with WordPress Development Services"
        paragraph="Enjoy real results with our WordPress development services, offering speed, style, better conversions and tailored growth solutions."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-5-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our WordPress Services"
        paragraph="We provide unique WordPress services that enhance performance, increase speed and deliver strong results, helping your company grow beyond just basic website setup."
        imageSrc="/imgs/services/img-5-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/wordpress/icon-1-1.png",
            title: "WordPress Website Design",
            description:
              "Struggling with unclear designs or inconsistent styles? Our WordPress website design services guarantee fully mobile-accessible, aesthetically pleasing designs with clear navigation. We help companies build optimized, user-friendly websites that drive sales.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-2.png",
            title: "WordPress Theme Customization",
            description:
              "Outdated themes hurt speed and user trust. Our WordPress theme customization experts refine performance, responsiveness, and branding to deliver a fast, stunning site that perfectly matches your business identity.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-3.png",
            title: "WordPress API Integration",
            description:
              "API integration might be challenging, but it improves website speed. With our effective WordPress API integration, we create secure and reliable connections that perform efficiently across multiple platforms, devices and third-party applications.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-4.png",
            title: " WordPress WooCommerce Solutions",
            description:
              "Sell smarter with our WooCommerce solutions. From stunning custom designs to fast, user-friendly checkouts and secure payment options, we build online stores that turn visitors into loyal customers and boost growth.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-5.png",
            title: " WordPress Plugin Development",
            description:
              "Poorly built plugins can slow down or crash your site. Our WordPress plugin development team builds custom, secure, and lightning-fast plugins that boost functionality while keeping your site running at peak performance.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-4.png",
            title: "WordPress SEO Optimization",
            description:
              "SEO can feel overwhelming, but we make it simple and effective. Our WordPress SEO optimization strategies ensure fast loading, optimized content, and strong on-page SEO for higher rankings.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-1.png",
            title: "WordPress Security Enhancement",
            description:
              "Security is important yet often ignored. Our WordPress security services include powerful firewalls, real-time malware protection and SSL setup to keep your data safe and your business secure.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-6.png",
            title: "WordPress Migration Support",
            description:
              "Changing to WordPress for your website? To guarantee the safe transfer of content, design and SEO without broken links, data loss or formatting problems, we provide professional WordPress migration services.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for WordPress Website Development?"
        paragraph="Crescentic Digital delivers WordPress website development using modern strategies that simplify business growth, improve performance and drive hassle-free expansion for long-term online success."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-17.png",
            title: "Expertise & Experience",
            description:
              "As a leading provider of WordPress Development Services, we've built dependable websites for a range of sectors by combining creative design and skilled coding, from simple pages to complex platforms.",
          },
          {
            image: "/imgs/circle/circle-icon-18.png",
            title: "Tailored Solutions",
            description:
              "Our custom WordPress website design focuses on creating websites that are only designed to fulfill your company's goals. Every solution is designed to meet your demands, regardless of your company's size.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-19.png",
            title: "SEO & Performance Focus",
            description:
              "We prioritize WordPress SEO optimization by following best practices, ensuring fast load times, mobile compatibility and optimized content that boosts your rankings and keeps visitors engaged.",
          },
          {
            image: "/imgs/circle/circle-icon-20.png",
            title: "Security & Scalability",
            description:
              "Our trusted WordPress security measures include firewalls, role-based access, and plugin management to protect your site while allowing seamless scalability to handle increased traffic and evolving business needs.",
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
              "What Makes Crescentic Digital the Right Choice for WordPress Development?",
            answer:
              "Choosing Crescentic Digital means partnering with an agency that provides optimized WordPress Development Services, personalized support, and custom solutions. We help companies improve user experience and SEO through expert design and effective optimization.",
          },
          {
            question:
              " How Can I Pick the Perfect WordPress Theme for My Website?",
            answer:
              "The theme you choose depends on your brand, goals, and customer needs. Our expert WordPress theme customization services ensure your theme is fully responsive, personalized, and perfectly suited to grow your business.",
          },
          {
            question: "Why Does My WordPress Website Need Optimization?",
            answer:
              "Fast-loading websites boost SEO, user satisfaction, and conversions. Our WordPress optimization experts use techniques like caching, image optimization and file compression to ensure your store performs quickly and ranks higher.",
          },
          {
            question: "What’s the Best Way to Keep My WordPress Site Secure?",
            answer:
              "We use enterprise-level security, plugin updates, two-factor authentication and strong passwords to safeguard your website. Our qualified professionals protect your website from online threats using effective tools and secure coding practices.",
          },
          {
            question: " How Long Will It Take to Build My WordPress Website?",
            answer:
              "Features and complexity impact timelines. A basic website can be completed in a week, while more complex custom WordPress development could require longer time. We always offer effective WordPress Development Services without sacrificing quality or customer satisfaction.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
