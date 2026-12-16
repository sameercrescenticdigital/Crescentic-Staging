import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/custom-web-design-service" },
  title:
    "Custom Web Design Services That Transform Brands | Crescentic Digital",
  description:
    " Boost your brand with expert web design services and responsive website design delivering engaging, user-friendly, and high-performing websites for success.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/custom-web-design-service",
  },
  keywords: [
    "web design services",
    "web design ",
    "responsive website design",
    "ecommerce store design",
    "landing page design",
    "corporate website design",
    "portfolio website design ",
    "custom wordpress design",
    "user experience design",
    "website redesign services",
    "custom web design services",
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
        heading="Transform Your Brand with Powerful Custom Web Design Services"
        paragraph="Transform your brand with our custom web design services that bring eye-catching visuals, smooth navigation, and smart features to boost growth, build trust, and attract more customers."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-30-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Web Design Services"
        paragraph="Our web design services cover everything from strategy, design, launch, and ongoing support. We build responsive, scalable websites that match your goals, deliver seamless user experiences, and fuel long-term business growth."
        imageSrc="/imgs/services/img-30-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/custom-web-services/icon-1-1.png",
            title: " Responsive Website Design",
            description:
              "Want a site that works everywhere? Our responsive website design ensures flawless performance across desktops, tablets, and smartphones with fast speed, smooth navigation, and layouts built for user engagement.",
          },
          {
            image: "/imgs/services/custom-web-services/icon-1-2.png",
            title: " Ecommerce Store Design",
            description:
              "Selling online should feel effortless. Our ecommerce store design blends style with functionality, offering secure checkout, scalable features, and intuitive navigation to maximize sales while delivering a smooth shopping experience.",
          },
          {
            image: "/imgs/services/custom-web-services/icon-1-3.png",
            title: "Portfolio Website Design",
            description:
              "Showcase your best work the right way. Our portfolio website design highlights creativity, projects, and expertise in visually stunning, user-friendly formats that help you attract new clients with our custom web design services.",
          },
          {
            image: "/imgs/services/custom-web-services/icon-1-4.png",
            title: "Custom WordPress Design",
            description:
              "Need a website that’s flexible and easy to manage? Our custom WordPress design delivers sleek layouts, secure functionality, and scalable features tailored to your business vision and growth.",
          },
          {
            image: "/imgs/services/custom-web-services/icon-1-5.png",
            title: " Landing Page Design",
            description:
              "Looking to capture more leads? Our landing page design focuses on conversions with persuasive layouts, engaging copy, and clear calls-to-action that fuel campaigns and increase marketing performance.",
          },
          {
            image: "/imgs/services/custom-web-services/icon-1-6.png",
            title: "Corporate Website Design",
            description:
              "First impressions matter. That’s why our corporate website design builds credibility and trust by showcasing your company’s strengths, values, and services with polished layouts and professional navigation.",
          },
          {
            image: "/imgs/services/custom-web-services/icon-1-7.png",
            title: "User Experience Design",
            description:
              "Great design starts with people. Our user experience design creates simple, intuitive websites that are visually appealing, easy to navigate, and built to strengthen customer engagement and long-term loyalty.",
          },
          {
            image: "/imgs/services/custom-web-services/icon-1-8.png",
            title: "Website Redesign Services",
            description:
              "Is your website outdated? Our website redesign services transform old designs into modern, high-performing platforms with improved navigation, responsive layouts, and user-friendly features to keep your business competitive.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading=" Why Choose Crescentic Digital for Web Design?"
        paragraph="Choose us for expert web design tailored to your business. Our team ensures seamless delivery, long-term support, and innovative solutions that empower growth, engagement, and brand success."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-120.png",
            title: "10+ Years of Proven Excellence",
            description:
              "With over a decade of delivering high-quality responsive website design, we build websites that perform reliably, adapt seamlessly across devices, and meet the evolving needs of businesses with our custom web design services.",
          },
          {
            image: "/imgs/circle/circle-icon-121.png",
            title: "Conversion-Focused Design Strategy",
            description:
              "Our team specializes in creating results-driven websites. With engaging visuals and clear layouts, our landing page design approach maximizes conversions while ensuring your website actively supports business growth and customer satisfaction.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-122.png",
            title: "Scalable Custom Web Design Solutions",
            description:
              "We help businesses grow with tailored websites. From seamless integrations to unique features, our ecommerce store design ensures smooth performance, user-friendly navigation, and scalable websites built to last.",
          },
          {
            image: "/imgs/circle/circle-icon-123.png",
            title: " Transparent, Collaborative Process",
            description:
              "We believe in working closely with clients at every stage. Through regular updates, open communication, and a clear plan, our custom WordPress design services guarantee websites that truly reflect business goals.",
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
              "Why should I choose professional custom design services over templates?",
            answer:
              "Professional custom web design services ensure scalability, branding consistency, and optimized performance. Unlike templates, they are tailored to your goals, delivering unique designs that stand out and support business growth.",
          },
          {
            question: "How long does it take to design a custom website?",
            answer:
              "Timelines depend on complexity and features. Basic websites take 3–5 weeks, while advanced projects may require more. With our corporate website design expertise, we ensure realistic deadlines and regular updates throughout development.",
          },
          {
            question: "What’s included in your web design services?",
            answer:
              "Our services cover strategy, responsive design, coding, SEO optimization, integrations, testing, and support. We deliver websites that meet your brand’s vision, including stunning portfolio website design to showcase creativity and provide excellent user experiences.",
          },
          {
            question: "Can I redesign my existing website with you?",
            answer:
              "Yes, our website redesign services modernize outdated websites with better performance, mobile responsiveness, and fresh layouts, ensuring your brand stays competitive and relevant in today’s market.",
          },
          {
            question: "Do you provide ongoing support after website launch?",
            answer:
              "Yes, we provide maintenance, updates, and support to keep your website secure, fast, and effective. Our user experience design focus ensures long-term success and peace of mind after launch.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
