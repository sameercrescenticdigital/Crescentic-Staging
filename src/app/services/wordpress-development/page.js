export const metadata = {
  title: "Custom WordPress Development | SEO-Optimized WordPress Sites",
  description:
    "From themes and plugins to WooCommerce and performance optimization, we deliver custom WordPress solutions that scale.",
  keywords: [
    "WordPress Services",
    "WordPress Development Company",
    "wordpress development agency",
    "custom wordpress development company",
    "wordpress website development company",
    "wordpress web design services",
    "wordpress design and development",
    "wordpress developer support",
    "WordPress Development Services",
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
        heading="Transform Your Website with WordPress Development Services"
        paragraph="Enjoy effective progress with our WordPress development services, offering speed, style, conversions and unique growth solutions."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-5-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our WordPress Services"
        paragraph="We provide unique WordPress services that improve performance, speed and outcomes, allowing your company to expand beyond simple design or launch."
        imageSrc="/imgs/services/img-5-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/wordpress/icon-1-1.png",
            title: "WordPress Website Design",
            description:
              "Struggling with unclear designs or inconsistent styles? Our WordPress web design services guarantee fully mobile-accessible, aesthetically pleasing designs with clear navigation. We help companies build optimized, user-friendly websites that drive sales.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-2.png",
            title: "WordPress Theme Customization",
            description:
              "Incorrect theme customization can slow down your website. As a custom WordPress development company, we expertly optimize themes for speed, responsiveness and design, ensuring smooth user experiences, stability and top performance.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-3.png",
            title: "WordPress API Integration",
            description:
              "API integration might be challenging, but it improves website speed. As a reputable provider of WordPress development services, we create easy and safe connections that function well on many platforms, devices and third-party apps.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-4.png",
            title: "WordPress eCommerce Solutions",
            description:
              "Using WordPress for online sales? As a reputable WordPress website development company, we build secure, scalable eCommerce sites with fast checkout, payment gateway integrations and unique designs for easy purchasing.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-5.png",
            title: "WordPress Plugin Development",
            description:
              "Plugins can improve your site, but if they are not designed well, they can potentially cause issues. Our experts in custom WordPress development services create safe and quick plugins that increase functionality without compromising speed.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-4.png",
            title: "WordPress SEO Optimization",
            description:
              "SEO can feel overwhelming, but we make it simple and effective. Our WordPress design and development team ensures fast loading, optimized content, and strong on-page SEO for higher rankings.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-1.png",
            title: "WordPress Security Enhancement",
            description:
              "Security is important yet often ignored. As a trusted WordPress development agency, we set up malware detection software, firewalls and SSL certificates to completely safeguard your website and client information.",
          },
          {
            image: "/imgs/services/wordpress/icon-1-2.png",
            title: "WordPress Migration Support",
            description:
              "Changing to WordPress for your website? To guarantee the safe transfer of content, design and SEO without broken links, data loss or formatting problems, we provide professional WordPress developer support.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for WordPress Website Development?"
        paragraph="Crescentic Digital delivers WordPress website development using modern strategies that simplify business growth, improve performance and drive hassle-free expansion for long-term online success."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-17.png",
            title: "Expertise & Experience",
            description:
              "As a top WordPress development company, we've created dependable websites for a range of sectors by using creative design and skilled coding to create everything from simple pages to complex websites.",
          },
          {
            image: "/imgs/circle/circle-icon-18.png",
            title: "Tailored Solutions",
            description:
              "Our custom WordPress development company creates websites that are only designed to fulfill your company's goals. Every solution is designed to meet your demands, regardless of your company's size.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-19.png",
            title: "SEO & Performance Focus",
            description:
              "Our WordPress development services prioritize SEO best practices, mobile compatibility and quick loading times. We guarantee that your website provides the greatest user experience and ranks higher.",
          },
          {
            image: "/imgs/circle/circle-icon-20.png",
            title: "Security & Scalability",
            description:
              "As a reputable WordPress development agency, we create scalable and safe websites with firewalls, role restrictions and plugin management that can expand to meet your business's needs and traffic.",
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
              "Choosing Crescentic Digital involves working with a WordPress development agency that offers optimized services, specialized support and unique solutions. We successfully helped several companies in improving user experience and SEO, from design to optimization.",
          },
          {
            question:
              "How Can I Pick the Perfect WordPress Theme for My Website?",
            answer:
              "The theme you choose will rely on your brand, objectives and customer needs. We help you choose themes, customize them and make sure they are responsive as a WordPress website development company to make sure your website is ideal for your company.",
          },
          {
            question: "Why Does My WordPress Website Need Optimization?",
            answer:
              "Fast-loading websites increase SEO, user happiness and conversions. We optimize your website utilizing clever strategies like caching, image compression and file compression as a reputable WordPress development company to guarantee optimal speed and visibility.",
          },
          {
            question: "What’s the Best Way to Keep My WordPress Site Secure?",
            answer:
              "We use enterprise-level security, plugin updates, two-factor authentication and strong passwords to safeguard your website. Our qualified professionals from a top WordPress development business protect your website from online dangers and viruses.",
          },
          {
            question: "How Long Will It Take to Build My WordPress Website?",
            answer:
              "Features and complexity impact timelines. A basic website can be completed in a week, while more complex custom WordPress development could require longer time. We always offer effective WordPress Development Services without sacrificing quality or customer pleasure.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
