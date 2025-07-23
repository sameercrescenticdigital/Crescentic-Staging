export const metadata = {
  title: " Email Marketing Services | Automation & Strategy for B2B",
  description:
    "Boost open rates, automate workflows, and grow revenue with personalized email marketing campaigns and smart segmentation.",
  keywords: [
    "email marketing",
    " marketing automation",
    "B2B email strategy",
    "drip campaigns",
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
        heading="Drive More Clicks with Email Marketing "
        paragraph="We provide expert email marketing with simple tools, clear reports, and proven strategies to reach your audience."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-15-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Email Marketing Services"
        paragraph="To support the expansion of your company, we provide full-service email marketing.  Our simple, effective and unique strategies guarantee that your emails are seen by the appropriate people and provide results."
        imageSrc="/imgs/services/img-15-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/ems/icon-1-1.png",
            title: "Strategic Email Planning",
            description:
              "We design customised email campaigns that complement your company's goals.  This requires setting precise goals, identifying target markets and choosing the most effective timing and message to have the most possible impact.",
          },
          {
            image: "/imgs/services/ems/icon-1-2.png",
            title: "List Building Management",
            description:
              "We assist you in creating and maintaining top-notch email lists, making sure they are frequently cleaned and checked for improved deliverability and increased audience engagement.",
          },
          {
            image: "/imgs/services/ems/icon-1-3.png",
            title: "Segmentation & Targeting",
            description:
              "We divide your email list into segments based on demographics, interests and consumer behaviour. This allows us to deliver each subscriber unique content that increases engagement rates and strengthens your relationship with your audience.",
          },
          {
            image: "/imgs/services/ems/icon-1-4.png",
            title: "Automation Campaign Setup",
            description:
              "We design automatic email sequences, including follow-ups and welcome emails, to grow and re-engage your audience and guarantee ongoing communication even when you're not actively working on campaigns.",
          },
          {
            image: "/imgs/services/ems/icon-1-5.png",
            title: "Performance Tracking",
            description:
              "We continually optimise to enhance the outcomes and overall success of your email campaigns by monitoring and testing important email performance indicators including open rates, click-through rates and ROI.",
          },
          {
            image: "/imgs/services/ems/icon-1-6.png",
            title: "Platform Integration Setup",
            description:
              "To provide continuous automation and data-driven decisions that enhance campaign success and customer relationship management, we set up and integrate email systems like Klaviyo, Mailchimp and HubSpot.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Email Marketing Services?"
        paragraph="We are a group of reputable email marketing experts committed to assisting companies in expanding using tried-and-true techniques.  Our goal is to maximise return on investment via automation, customisation and quantifiable outcomes."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-68.png",
            title: " 25+ Years of Combined Digital Experience",
            description:
              "Our team has years of experience in digital marketing and can provide the technical expertise and strategic insights to assist companies of all sizes by using email campaigns to achieve success.",
          },
          {
            image: "/imgs/circle/circle-icon-69.png",
            title: "82+ Awards for Creative & Campaign Excellence",
            description:
              "We've received appreciation for our creative email campaigns that boost output and provide great results.  Our dedication to quality and innovative achievement in the field is reflected in our awards.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-70.png",
            title: "89+ Active Clients Across Industries",
            description:
              "Over 89 customers across a variety of sectors, from SaaS to eCommerce, have benefited from our customised email marketing methods, which increase engagement and income via successful campaigns.",
          },
          {
            image: "/imgs/circle/circle-icon-71.png",
            title: "Certified in Top Platforms",
            description:
              "Leading email marketing platforms like Klaviyo, HubSpot and Mailchimp have certified our team, guaranteeing that we provide our customers with the highest level of automation, personalisation and deliverability.",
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
            question:
              "What exactly can your email marketing service do for my business?",
            answer:
              " Our email marketing service delivers meticulously crafted campaigns, written with persuasive power and designed to build relationships, drive measurable engagement, and convert your ideal customers through consistent, timely, and value-driven messages that speak directly to their wants, needs, and untapped desires.",
          },
          {
            question: "How often should I send emails to my subscribers?",
            answer:
              " Rather than overwhelm your subscribers or let them forget you exist, we create a well-paced strategy that aligns with your brand’s voice, your customers’ habits, and proven frequency benchmarks that maintain attention, build trust, and encourage continuous interaction without wearing out your welcome.",
          },
          {
            question:
              "Will you handle the copywriting and design for each campaign?",
            answer:
              " Yes, and with the kind of obsessive attention to detail that David Ogilvy himself would have demanded—we write each word with purpose, design each element for clarity and visual persuasion, and obsess over the headline until it grabs the reader by the collar and pulls them in.",
          },
          {
            question: "How do you measure the success of each campaign?",
            answer:
              " We measure success through precise metrics—open rates, click-through rates, conversions, and engagement timelines—because what gets measured gets improved, and every email we send is refined and tested to squeeze every drop of value from your list, while maximizing lifetime customer loyalty.",
          },
          {
            question:
              "What types of businesses benefit most from your email marketing services?",
            answer:
              " Whether you run a thriving e-commerce store, a SaaS company scaling for growth, or a service brand hungry for leads, the businesses that benefit most are those ready to communicate with clarity, frequency, and purpose, and want every email to work harder than most websites ever do.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
