export const metadata = {
  title: "Logo & Brand Identity Design Services | Crescentic Digital",
  description:
    "Build a lasting impression with Crescentic Digital’s logo design and brand identity services—crafted for recognition, trust, and visual appeal.",
  keywords: [
    "logo design",
    "brand identity",
    " branding agency",
    " visual branding",
    "Crescentic Digital design services",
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
        heading="Design Logos That Drive Conversions"
        paragraph="Your first impression is your logo.  Our branding services provide striking, enduring designs that set you apart.  Together, let's create something incredible!"
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-17-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our Logo & Branding Services"
        paragraph="Our complete logo and branding services assist companies in developing a powerful visual identity.  From logos to comprehensive brand strategies, we make sure your company is unique and engages with your target market."
        imageSrc="/imgs/services/img-17-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/logo-brand/icon-1-1.png",
            title: "Logo Design",
            description:
              "Our logo design services concentrate on producing a distinctive, memorable logo that embodies your brand's ideals, leaving a lasting impact on your audience and differentiating you from rivals.",
          },
          {
            image: "/imgs/services/logo-brand/icon-1-2.png",
            title: "Brand Identity Design",
            description:
              "We create comprehensive brand identities that are uniform across all of your marketing security, including fonts, colours and images.  Your audience will connect with your brand identity, which will represent your beliefs.",
          },
          {
            image: "/imgs/services/logo-brand/icon-1-3.png",
            title: "Brand Strategy",
            description:
              "Our brand strategy services are intended to establish the target market, positioning and voice of your business.  We provide a road plan to help you engage with your audience and encourage expansion.",
          },
          {
            image: "/imgs/services/logo-brand/icon-1-4.png",
            title: "Brand Guidelines",
            description:
              "We provide comprehensive brand guidelines to guarantee clarity across all media and platforms.  These rules include tone of voice, colour palettes, typefaces and logo use for a consistent brand image.",
          },
          {
            image: "/imgs/services/logo-brand/icon-1-5.png",
            title: "Logo Redesign",
            description:
              "We provide logo redesign services to build a new, current version of your logo that better suits your company and draws in your target market if your existing one no longer accurately represents your brand.",
          },
          {
            image: "/imgs/services/logo-brand/icon-1-6.png",
            title: "Collateral Design",
            description:
              "We provide premium marketing materials that complement your brand identity, such as flyers, brochures and business cards.  These resources assist you in conveying your message to your clients in an understandable and expert manner.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Logo & Brand Identity Process"
        sectionParagraph="Our branding and logo development method guarantees that we comprehend the needs of your company and provide designs that appeal to your target market.  We collaborate closely with you during the whole process."
        cards={[
          {
            number: "01",
            title: "Discovery & Strategy Session",
            description:
              "We start by comprehending your audience, vision and company objectives.  In order to develop a distinctive and powerful brand identity, this session assists us in coordinating our design approach with your goals.",
          },
          {
            number: "02",
            title: "Audience & Market Research",
            description:
              "We carry out in-depth research on industry trends and your target audience.  This guarantees that your branding stands out in your sector and communicates directly to the appropriate audience.",
          },
          {
            number: "03",
            title: "Logo & Visual Concepts",
            description:
              "Our team creates a variety of logo and visual ideas, using imaginative designs to realise your brand's goal.  We make sure the images appeal to your audience and represent your company's ideals.",
          },
          {
            number: "04",
            title: "Feedback & Iterations",
            description:
              "We work together to get your input and improve designs.  This procedure guarantees that your vision is captured in the final branding and that it completely complements your company's identity.",
          },
          {
            number: "05",
            title: "Brand Book & Asset Delivery",
            description:
              "We provide a brand book with rules for using colours, typefaces, logos and other visual components.  We also provide all the resources required for the success of your brand.",
          },
          {
            number: "06",
            title: "Launch Support",
            description:
              "We provide help to make sure everything runs properly during the launch of your brand.  We assist with the new brand identity's implementation on all channels, from digital to print.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Logo & Brand Identity Service?"
        paragraph="We are experts in developing recognisable brand identities and logos that engage your target market and provide quantifiable outcomes.  Here are some reasons why companies rely on us to make their brand a reality."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-76.png",
            title: "3x Increase in Engagement",
            description:
              "Our customers have reported a threefold rise in engagement as a result of our new branding tactics.  We ensure that your brand draws in and maintains interest by producing designs that speak to people.",
          },
          {
            image: "/imgs/circle/circle-icon-77.png",
            title: "45% Boost in Brand Recall",
            description:
              "Our updated logos have resulted in a 45% increase in brand recall.  Your company will remain in the thoughts of your clients long after they have seen your brand if you have a unique and memorable logo.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-78.png",
            title: "Tailored Branding That Speaks Your Language",
            description:
              "We develop unique brand identities that engage with your target market and make your company accessible and relevant.  Our designs guarantee that your message is effective and clear.",
          },
          {
            image: "/imgs/circle/circle-icon-79.png",
            title: "Creative Designs That Set You Apart",
            description:
              "Our team creates unique and imaginative branding and logos that set you apart from the competition.  We concentrate on design components that draw attention to and identify your company.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "What exactly does your branding service include?",
            answer:
              "Branding goes way beyond a logo. We help shape your brand’s identity from the ground up—strategy, tone of voice, color systems, typography, messaging, and more. It’s the full package to help you stand out and stay consistent.",
          },
          {
            question: "How long does the branding process usually take?",
            answer:
              "It depends on the scope. But most full branding projects take somewhere from 3 to 6 weeks.",
          },
          {
            question: "Can you redesign an existing logo?",
            answer:
              "Definitely. You want a subtle refresh, a full rebrand or anything else, we’ll update your logo. And keep the spirit of what makes your brand recognizable.",
          },
          {
            question: "What if I don’t like the first logo concepts?",
            answer:
              "No worries at all! We include revision rounds for that very reason. Branding is a process, not a one-shot deal. We’ll work with your feedback and fine-tune the design until it truly feels right.",
          },
          {
            question: "Will I be able to use my branding across all platforms?",
            answer:
              "Yes, and that’s the goal. We deliver everything in versatile formats, along with brand guidelines that make it easy to stay consistent—whether you’re building a website, launching ads, or designing merch.",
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
