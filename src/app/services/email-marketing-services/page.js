import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/email-marketing-services" },
  title: " Boost Engagement and ROI with Email Marketing Services",
  description:
    "Drive ROI with expert email marketing. We craft high-performing emails with automation, content and strategy to convert, retain and grow loyal customers.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/email-marketing-services",
  },
  keywords: [
    "email marketing services",
    " email marketing",
    "email campaign strategy",
    "email list building",
    "email content",
    "email template design",
    "automated email sequences",
    "email deliverability",
    "ecommerce email marketing",
    "email analytics",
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

export default function EmailMarketing() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Boost Engagement and ROI with Email Marketing Services"
        paragraph="Grow your business with email marketing services that build real connections, boost loyalty, and turn every email into profit."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-15-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Email Marketing Services"
        paragraph="Ready to turn subscribers into loyal customers? Our Email Marketing Services blend strategy, automation and compelling content to make your brand unforgettable."
        imageSrc="/imgs/services/img-15-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/ems/icon-1-1.png",
            title: " Email Campaign Strategy",
            description:
              "Guesswork won’t grow your business. Our email campaign strategy builds tailored, data-backed roadmaps aligned with your goals, audience behavior, and trends to ensure every email drives results.",
          },
          {
            image: "/imgs/services/ems/icon-1-2.png",
            title: "Email List Building",
            description:
              "Sending the same message to everyone kills engagement. We focus on organic email list building and intelligent segmentation to ensure the right subscribers get personalized content that boosts open rates, click-throughs, and conversions.",
          },
          {
            image: "/imgs/services/ems/icon-1-3.png",
            title: "Email Content Creation",
            description:
              "Boring emails don’t convert. Our high-impact email content turns your messages into powerful stories that grab attention, spark curiosity, build loyalty, and drive action with every scroll, click, and open.",
          },
          {
            image: "/imgs/services/ems/icon-1-4.png",
            title: "Email Template Design",
            description:
              "Ugly or broken layouts tank performance. We specialize in email template design that’s responsive, branded, and optimized for fast loading, easy reading, and strong conversions across all devices.",
          },
          {
            image: "/imgs/services/ems/icon-1-5.png",
            title: "Automated Email Sequences",
            description:
              "Manual emails can’t scale your business. Our automated email sequences like welcome flows, abandoned cart reminders, upsells, and re-engagement emails work 24/7 to nurture leads and increase customer lifetime value.",
          },
          {
            image: "/imgs/services/ems/icon-1-6.png",
            title: "Email Deliverability Optimization",
            description:
              "Landing in the spam folder means lost revenue. We improve your email deliverability by protecting your sender reputation, authenticating domains, and maintaining list hygiene so your emails hit the inbox every time.",
          },
          {
            image: "/imgs/services/ems/icon-1-2.png",
            title: "Ecommerce Email Marketing ",
            description:
              "Generic emails don’t drive ecommerce growth. Our ecommerce email marketing leverages platforms like Klaviyo and Shopify to build high-converting flows that generate repeat purchases and build long-term loyalty.",
          },
          {
            image: "/imgs/services/ems/icon-1-4.png",
            title: "Email Analytics Service ",
            description:
              "Guessing doesn’t grow your business. With powerful email analytics, we track open rates, click-throughs, revenue, and subscriber behavior to help you make smarter, data-driven decisions that continually improve campaign results.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital For Email Marketing"
        paragraph="Choosing the right partner for Email Marketing can make or break your success. At Crescentic Digital, we bring strategy, creativity, and performance together to drive real results."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-68.png",
            title: " Expert-Led Strategy That Converts",
            description:
              "We don’t believe in cookie-cutter solutions. Our team crafts every email campaign strategy around your brand, audience behavior, and goals to increase open rates, conversions, and long-term customer value.",
          },
          {
            image: "/imgs/circle/circle-icon-69.png",
            title: "All-In-One Email Solutions",
            description:
              "Juggling platforms and freelancers wastes time. Our full-stack Email Marketing services handle everything from copy to automation in-house, ensuring faster execution, seamless coordination, and stronger performance for every campaign.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-70.png",
            title: " Industry-Specific Email Campaigns",
            description:
              "Different industries need different messaging. We use powerful email list building techniques to target the right segments, ensuring your message resonates, converts, and reaches the most engaged subscribers.",
          },
          {
            image: "/imgs/circle/circle-icon-71.png",
            title: "Transparent Reporting, Real Growth",
            description:
              "You can’t grow what you can’t measure. Our intuitive email analytics reveal detailed insights into performance, so you can optimize campaigns and make smarter, data-driven marketing decisions faster.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading=" FAQS"
        faqs={[
          {
            question: "What’s included in your email marketing services?",
            answer:
              "Our Email Marketing services include everything from strategy and design to automation and analytics. We help you connect with your audience, boost conversions and build loyal customer relationships that last.",
          },
          {
            question: "Do you write the emails or do we provide the content?",
            answer:
              "We take care of the entire email content process for you. Every message is crafted to reflect your brand voice, grab attention, spark engagement, and guide your audience toward taking action.",
          },
          {
            question: " Can you design branded templates for our emails?",
            answer:
              " Yes, our email template design service ensures your emails look professional, mobile-friendly, and on-brand. We make sure your message is visually appealing, easy to read, and instantly recognizable.",
          },
          {
            question: " Do you set up automated email workflows for us?",
            answer:
              "Definitely. We create powerful automated email sequences that run in the background to welcome new leads, re-engage past customers, and guide users through the buying journey without any manual effort.",
          },
          {
            question:
              " How do you improve email performance and inbox placement?",
            answer:
              "We improve email deliverability by optimizing your list, authenticating your sender domain, and using best practices that keep your emails landing in inboxes and getting noticed by the right people.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
