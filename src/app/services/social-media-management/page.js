export const metadata = {
  title: " Social Media Management Services | Crescentic Digital",
  description:
    " Grow brand visibility and engagement across Facebook, LinkedIn, Instagram, and more. Custom strategies and creative content.",
  keywords: [
    "social media marketing",
    "SMM services",
    "Facebook marketing",
    ", Instagram management",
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
        heading="Grow Your Client With Social Media Management"
        paragraph="We create, schedule and analyze your social media to attract more people. Right strategy, right channels, real results."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-13-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our Social Media Management Services"
        paragraph="We take care of everything, including content production, advertisements, influencer marketing and community responses, so your social media presence develops with purpose, regularity and understandable outcomes."
        imageSrc="/imgs/services/img-13-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/smm/icon-1-1.png",
            title: "Smart Content Planning",
            description:
              "According to your goals, important occasions and audience preferences, we develop a content schedule.  Every month, it ensures that your postings are goal-driven, consistent and timely.",
          },
          {
            image: "/imgs/services/smm/icon-1-2.png",
            title: "Eye-Catching Visuals",
            description:
              "From unique visuals to reels and motion design, we create beautiful material that is optimized for every device and captivates viewers in a manner that makes them want to scroll.",
          },
          {
            image: "/imgs/services/smm/icon-1-3.png",
            title: "Daily Social Buzz",
            description:
              "We communicate with your followers every day and publish often to foster trust, increase engagement and maintain your brand's visibility in your audience's social media stream.",
          },
          {
            image: "/imgs/services/smm/icon-1-4.png",
            title: "Creator Boost Power",
            description:
              "We collaborate with influencers and use genuine user-generated content to organically promote your message, fostering credibility and increasing your audience via actual voices.",
          },
          {
            image: "/imgs/services/smm/icon-1-5.png",
            title: "Real-Time Responses",
            description:
              "We quickly respond to messages, filter comments and have conversations with your audience, ensuring that your community is satisfied, heard and engaged with your brand every single day.",
          },
          {
            image: "/imgs/services/smm/icon-1-6.png",
            title: "Clear Growth Reports",
            description:
              "We provide you monthly reports that are easy to understand, include helpful information and offer simple advice to help you do better and expand more quickly.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Social Media Management Process"
        sectionParagraph="From brand audit to ongoing optimization, our social media process ensures your content strategy is data-backed, creative, and aligned with your goals."
        cards={[
          {
            number: "01",
            title: "Audit & Market Research",
            description:
              "We examine your existing social media accounts, research your rivals, analyze audience behavior and look at trends to determine what is effective and what you can improve.",
          },
          {
            number: "02",
            title: "Strategy Development",
            description:
              "We create an unique approach for you that includes monthly goals to monitor, the best platforms to employ, content ideas and audience communication techniques.",
          },
          {
            number: "03",
            title: "Content Creation",
            description:
              "Our creative team ensures that everything looks nice and feels appropriate for your business by creating captivating posts, reels, motion graphics and subtitles that your audience will enjoy.",
          },
          {
            number: "04",
            title: "Publishing & Real-Time Monitoring",
            description:
              "We use intelligent technologies to schedule your articles and closely monitor their performance when they go live, keeping an eye on likes, comments and other indicators.",
          },
          {
            number: "05",
            title: "Paid Campaign Execution",
            description:
              "We create and manage advertising campaigns on Facebook, Instagram, TikTok, LinkedIn and other platforms, focusing on the right audience to generate clicks, leads and sales for your company.",
          },
          {
            number: "06",
            title: "Optimization & Monthly Reporting",
            description:
              "We keep eyes on everything, make adjustments when necessary and provide you with straightforward monthly reports that outline our progress, changes and next steps for improved outcomes.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Social Media Management?"
        paragraph="At Crescentic Digital, we combine creativity, data, and strategy to help brands build strong digital communities and drive real ROI. Here’s why businesses trust us:"
        boxes={[
          {
            image: "/imgs/circle/circle-icon-57.png",
            title: "Everything Handled by In-House Experts",
            description:
              "Everything is handled by our knowledgeable in-house staff, from ad purchasing to content creation.  Better brand consistency, quicker work and more seamless communication without depending on outside providers are all benefits of this.",
          },
          {
            image: "/imgs/circle/circle-icon-58.png",
            title: "Industry-Focused Social Media Strategy",
            description:
              "Whether your business is B2B, retail, healthcare or education, we customize our methods accordingly.  Your social media strategy is well suited to the preferences of your audience, market trends and corporate goals.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-59.png",
            title: "Clear Reports with Actionable Insights",
            description:
              "You'll constantly be aware of the state of your social media accounts.  We provide monthly reports and real-time dashboards with clear data and advice to help you advance.",
          },
          {
            image: "/imgs/circle/circle-icon-60.png",
            title: "One Contact for Everything You Need",
            description:
              "A committed account manager who is familiar with your brand, maintains organization, responds to inquiries promptly and ensures that nothing is overlooked will be your partner.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question:
              "Are these social media management services for small businesses?",
            answer:
              "Yes, we do offer affordable social media management services for small businesses.",
          },
          {
            question:
              "Can digital marketing agencies use your white label social media management services?",
            answer:
              "Definitely. Our white label social media management services let agencies deliver expert content, Facebook marketing, and Instagram advertising under their brand.",
          },
          {
            question:
              "How is pricing structured for social media manager services?",
            answer:
              "Social media management services pricing varies by platform count, posting frequency, and add-ons like Facebook ads or influencer marketing. Ask for our social media management services price list.",
          },
          {
            question:
              "Do your social media management services include content creation?",
            answer:
              "Yes, our full-service social media management includes content calendars, branded visuals, and captions tailored to your social media strategy and audience.",
          },
          {
            question: "Do you provide social media analytics and reporting?",
            answer:
              "Yes, our social media marketing management services include monthly marketing performance analytics covering reach, engagement, and lead generation insights.",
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
