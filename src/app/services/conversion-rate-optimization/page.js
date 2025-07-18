export const metadata = {
  title: "Conversion Rate Optimization Services | CRO for B2B & eCommerce",
  description:
    "Improve your ROI with CRO strategies that turn traffic into revenue. Heatmaps, A/B testing, UX fixes & performance audits.",
  keywords: [
    "conversion rate optimization",
    "CRO services",
    "landing page optimization",
    "A/B testing",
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
        heading="Smart CRO Tweaks to Boost Conversions"
        paragraph="Use CRO to convert more visitors into purchases.  With improved results and no more advertising, we test, adjust and increase your sales."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-14-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Conversion Rate Optimization Services"
        paragraph="Our Conversion Rate Optimization (CRO) services have a core responsibility and that is to convert each visitor into paying one. We evaluate user behavior, test page layouts, and optimize them. Your site’s performance and visibility are our main duties."
        imageSrc="/imgs/services/img-14-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/cro/icon-1-1.png",
            title: "Bounce Rate Fixes",
            description:
              "We assist you in reducing your bounce rate by enhancing the user experience, page design and content clarity to encourage users to stay longer, explore more and take action.",
          },
          {
            image: "/imgs/services/cro/icon-1-2.png",
            title: "Click-Through Boost",
            description:
              "We boost your click-through rate by using more interesting calls-to-action, strategically placed buttons and more clear wording that attracts visitors to click and explore your website further.",
          },
          {
            image: "/imgs/services/cro/icon-1-3.png",
            title: "Engagement Tracking Insights",
            description:
              "We keep track of each visitor's page visits and entry and departure points to enhance content flow and keep people interested in the things that are most important to them.",
          },
          {
            image: "/imgs/services/cro/icon-1-4.png",
            title: "Speed Optimization Tips",
            description:
              "We improve your website's performance so that pages load quickly, decreasing drop-offs and increasing user satisfaction.  Faster websites enhance the likelihood that visitors will become leads and keep them on the site longer.",
          },
          {
            image: "/imgs/services/cro/icon-1-5.png",
            title: "Leads and Conversions",
            description:
              "We track cost per conversion and leads produced to ensure that your advertisements are producing real results.  Our adjustments help convert visitors into actual paying clients rather than simply clicks.",
          },
          {
            image: "/imgs/services/cro/icon-1-6.png",
            title: "ROI Performance Check",
            description:
              "We continuously assess your ROI to ensure that each modification is worthwhile.  Our objective is to improve outcomes without wasting your money on ineffective solutions.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Conversion Rate Optimization Process"
        sectionParagraph="Our CRO approach finds the factors that prevent users from making a purchase and then makes intelligent adjustments to improve leads, sales and the general functionality of the website without requiring traffic."
        cards={[
          {
            number: "01",
            title: "Website Performance Audit",
            description:
              "We begin by evaluating the usability, structure and speed of your website.  This helps us in identifying any problems that prevent users from clicking, remaining or finishing a form or transaction.",
          },
          {
            number: "02",
            title: "Audience Behavior Tracking",
            description:
              "We look at how visitors navigate your website, what they click, ignore or depart.  This helps us identify their problem areas so that we can improve the design.",
          },
          {
            number: "03",
            title: "Landing Page Analysis",
            description:
              "We thoroughly examine your landing pages to make sure they are understandable, beneficial and easy to use.  Conversion rates may rise significantly with even little adjustments to the content or appearance.",
          },
          {
            number: "04",
            title: "A/B Testing Execution",
            description:
              "To determine what performs best, we test many iterations of layouts, buttons and headlines.  By using A/B testing, we can make informed modifications based on actual user behavior rather than simply assumption or guesswork.",
          },
          {
            number: "05",
            title: "Funnel Optimization Plan",
            description:
              "TWe enhance every stage of your client experience, from the first click to the last transaction.  This makes it easier for more users to navigate your website and do the activity you want.",
          },
          {
            number: "06",
            title: "Ongoing Reporting & Tweaks",
            description:
              "We continue after launch.  To continue increasing your conversions and achieving the greatest outcomes, we continuously monitor data, review results and make minor adjustments.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Conversion Rate Optimization?"
        paragraph="Our team uses real data, tried-and-true CRO techniques and adjustments that increase sales without spending more money on advertising to help you convert more visitors into customers."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-61.png",
            title: "Data-Driven Approach That Works",
            description:
              "We use actual data, not assumptions. T o optimize the performance of your website, we analyze user behavior and test adjustments to determine exactly what increases conversions.",
          },
          {
            image: "/imgs/circle/circle-icon-65.png",
            title: "CRO Experts You Can Trust",
            description:
              "Our group is aware of what works.  With years of CRO expertise, we quickly identify problems and resolve them using astute, reliable strategies that are customized to your company's objectives.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-66.png",
            title: "Results Without Wasting Budget",
            description:
              "You need greater outcomes from the traffic you presently have, not more traffic.  We help you increase conversions without spending more money on clicks or advertisements.",
          },
          {
            image: "/imgs/circle/circle-icon-67.png",
            title: "Transparent Reporting and Support",
            description:
              "We keep you informed with clear updates and reports that are simple to understand.  You'll constantly be aware of what's progressing, what's functioning and how we're assisting in your development.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "What is conversion rate optimization (CRO)?",
            answer:
              "Conversion rate optimization is the process of improving your website so more visitors take action, like buying, signing up, or contacting you. Our conversion rate optimization services use data, testing, and smart design to boost performance.",
          },
          {
            question: "Why do I need CRO services?",
            answer:
              "If your site gets traffic but few sales, CRO is key. Our conversion rate optimization agency finds what’s stopping users and fixes it. Small changes can lead to big gains.",
          },
          {
            question: " How long does CRO take to show results?",
            answer:
              "Most websites see results in 4–6 weeks. Our team starts testing fast and delivers early wins. Each round of improvements builds better returns over time.",
          },
          {
            question: "What tools do you use for CRO?",
            answer:
              "We use top tools like Google Optimize, Hotjar, and A/B testing platforms. Our conversion rate optimization company blends tools with expert insights—no guesswork.",
          },
          {
            question: "Can CRO work for any industry?",
            answer:
              "Yes. Our CRO approach fits e-commerce, B2B, SaaS, and more. If your site has visitors, we help convert them. Every business can grow with smart optimization.",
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
