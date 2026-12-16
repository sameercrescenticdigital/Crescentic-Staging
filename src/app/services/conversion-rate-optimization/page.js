import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/conversion-rate-optimization" },
  title: "Drive Sales with Conversion Rate Optimization Services",
  description:
    "Turn clicks into customers with our CRO services. From A/B testing to landing page and mobile optimization, we help you grow sales without increasing ad spend.",
  alternates: {
    canonical:
      "https://www.crescenticdigital.com/services/conversion-rate-optimization",
  },
  keywords: [
    "conversion rate optimization",
    "CRO services",
    "landing page optimization",
    "conversion rate optimization services ",
    "A/B testing",
    "user behavior analytics",
    "form optimization",
    "website speed optimization",
    "copywriting for conversions",
    "conversion funnel",
    "CRO mobile optimization",
  ],
};

import React from "react";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import AiBanner from "@/app/components/ai-video-production/AiBanner";
import CRO_Stats from "@/app/components/CRO_Components/CRO_Stats";
import CRO_Reviews from "@/app/components/CRO_Components/CRO_Reviews";

export default function ConversionRateOptimization() {
  return (
    <>
      {/* <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="More sales from the traffic you already have."
        paragraph="Our conversion rate optimization services boost conversions, increase engagement, and turn your existing traffic into consistent, high-value sales."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-14-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      /> */}

      <AiBanner
        title="More sales from the traffic you already have."
        description="You've invested in bringing shoppers to your store. We help more of them become customers through research, better buying experiences and careful testing."
        ctaText2="Book a Free CRO Strategy Session"
        ctaText1=""
        imageSrc="/imgs/services/cro_banner.webp"
        industry=""
        imgWidth="600"
        imgHeight="600"
        subtitle="CONVERSION RATE OPTIMIZATION"
      />
      <CRO_Stats caseStudyLink="/case-studies" />
      <CRO_Reviews />
      {/* <TwoColumnSection
        heading="Our CRO Services"
        paragraph="From landing pages to mobile responsiveness, our CRO services offer targeted solutions that enhance user experience, fix drop-off points and improve overall site performance."
        imageSrc="/imgs/services/img-14-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/cro/icon-1-1.png",
            title: "Landing Page Optimization",
            description:
              "Cluttered landing pages cause users to bounce. Our landing page optimization services create clean, engaging layouts with strong calls-to-action that keep visitors focused and lead them toward the next step.",
          },
          {
            image: "/imgs/services/cro/icon-1-2.png",
            title: "A/B Testing (Split Testing)",
            description:
              "Guesswork wastes time and traffic. With our A/B testing services, you’ll discover exactly which headlines, CTAs, and visuals perform best, so every change is driven by real user data and leads to measurable gains.",
          },
          {
            image: "/imgs/services/cro/icon-1-3.png",
            title: "User Behavior Analytics",
            description:
              "If you don’t know where users get stuck, you can’t fix it. With tools like heatmaps and session recordings, our user behavior analytics reveal exactly what’s slowing users down so you can streamline your design and content for smoother engagement.",
          },
          {
            image: "/imgs/services/cro/icon-1-4.png",
            title: " Website Speed Optimization",
            description:
              "Slow load times frustrate users and hurt conversions. Our website speed optimization services compress assets, boost performance, and enhance mobile responsiveness to keep users engaged and ready to convert.",
          },
          {
            image: "/imgs/services/cro/icon-1-5.png",
            title: " Form Optimization",
            description:
              "Lengthy or confusing forms drive users away. Through smart form optimization, we make forms faster, more intuitive, and easier to complete while still capturing only what matters and improving the user experience.",
          },
          {
            image: "/imgs/services/cro/icon-1-6.png",
            title: "Copywriting for Conversions",
            description:
              "Weak copy leads to missed opportunities. Our copywriting for conversions emphasizes benefits, addresses pain points, and drives action by guiding visitors from curiosity to conversion.",
          },
          {
            image: "/imgs/services/cro/icon-1-1.png",
            title: "Conversion Funnel Analysis",
            description:
              "A confusing customer journey leads to drop-offs and lost revenue. Our conversion funnel analysis uncovers friction at every stage, from entry to checkout, and helps optimize the entire path to purchase for better results.",
          },
          {
            image: "/imgs/services/cro/icon-1-3.png",
            title: "CRO Mobile Optimization",
            description:
              "Mobile users expect instant results. Our CRO mobile optimization boosts load speed, simplifies navigation, and delivers thumb-friendly designs that keep visitors engaged instead of bouncing away.",
          },
        ]}
      /> */}
      {/* <CaseStudyBanner />
      <TestimonialCarousel /> */}
      {/* <Slider /> */}
      {/* <InlineBoxes
        heading="Why Choose Crescentic Digital for Conversion Rate Optimization?"
        paragraph="Crescentic Digital delivers powerful, data-driven Conversion Rate Optimization strategies that turn traffic into sales without raising your ad spend, helping you unlock your website’s full conversion potential."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-61.png",
            title: "Data-Driven Approach That Works",
            description:
              "We rely on real data, not assumptions. Using user behavior analytics, we track clicks, scrolls and patterns to uncover what’s stopping users and optimize your site for better conversions.",
          },
          {
            image: "/imgs/circle/circle-icon-65.png",
            title: "CRO Experts You Can Trust",
            description:
              "Our experienced CRO specialists use proven A/B testing methods to compare layouts, CTAs and content. We quickly spot what works, tailoring winning strategies to your business for real impact.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-66.png",
            title: "Better Results, No Extra Ad Spend",
            description:
              "Why chase more traffic when you can convert better? Our conversion rate optimization services improve performance using what you already have, maximizing ROI without spending extra on ads or clicks.",
          },
          {
            image: "/imgs/circle/circle-icon-67.png",
            title: "Transparent Reporting and Support",
            description:
              "We keep you informed every step of the way. From landing page optimization to funnel improvements, our clear reports highlight progress, insights, and next steps to keep you confidently in control.",
            reverse: true,
          },
        ]}
      /> */}
      {/* <GalaxySection />
      <OrangeBar /> */}
      <Contactsec />

      <FaqSection
        heading="What People Ask Frequently"
        icon="plus"
        faqs={[
          {
            question: "How can CRO improve my website’s performance?",
            answer:
              "Our conversion rate optimization services focus on enhancing user experience, guiding visitors more effectively through your site, and increasing conversions without raising your ad spend or relying on additional traffic.",
          },
          {
            question: "Why is website speed so important for conversions?",
            answer:
              "Slow load times frustrate users and hurt conversions. Through website speed optimization, we ensure fast, responsive performance across devices, helping reduce bounce rates and increase engagement instantly.",
          },
          {
            question: " What role do forms play in conversions?",
            answer:
              "Complex or lengthy forms can push users away. Our form optimization streamlines lead capture processes, making it easier for visitors to complete actions and boosting submission rates effortlessly.",
          },
          {
            question: "How does content influence user decisions?",
            answer:
              "Great content drives action. With strategic copywriting for conversions, we craft compelling headlines and benefit-focused messaging that guide users through your funnel and turn interest into real results.",
          },
          {
            question: "Is CRO important for mobile users?",
            answer:
              "Absolutely. With more users on smartphones, CRO mobile optimization delivers seamless mobile experiences through fast load times, intuitive navigation, and tap-friendly design that boost conversions on all screen sizes.",
          },
        ]}
      />
      {/* <BlogCards /> */}
    </>
  );
}
