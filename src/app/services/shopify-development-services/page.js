import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/shopify-development-services" },
  title: "Shopify Development Services | Apps & Themes – Crescentic",
  description:
    "Need custom Shopify development services? Crescentic builds themes, apps, integrations, and workflows around your business. Tell us what your store needs.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/shopify-development-services",
  },
  keywords: [
    "Shopify Development Services",
    "Shopify Development",
    "Services",
    "Shopify agency",
    "Shopify website",
    "Shopify SEO services",
    "Shopify website developers",
    "Shopify Developers",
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
import AiBanner from "@/app/components/ai-video-production/AiBanner";
import WhyCustom from "@/app/components/global-components/why-custom/whycustom";
import ServicesGrid from "@/app/components/global-components/services-grid/servicesgrid";
import ProcessSection from "@/app/components/global-components/process-section/processsection";
import WhoWeWorkWith from "@/app/components/global-components/who-we-work-with/whoweworkwith";
import CtaGradient from "@/app/components/global-components/cta-gradient/ctagradient";
import FeaturedCaseStudies from "@/app/components/global-components/featured-case-studies/featuredcasestudies";
import WhatWeBuild from "@/app/components/global-components/what-we-build/whatwebuild";

export default function ShopifyDevelopment() {
  return (
    <>
      {/* <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading=" Grow Your Brand With Shopify Development Services"
        paragraph="Our Shopify Development Services are built to transform your online store into a high-converting digital shopping experience."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-1-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      /> */}
      <AiBanner
        title="Shopify Development Built Around Your Business"
        description={
          <>
            Your Shopify store should match the way your business works.
            Through our <b>Shopify development services</b>, Crescentic Digital
            builds and upgrades themes, apps, and store workflows. As a result,
            your team can handle tasks that a standard setup cannot.
          </>
        }
        ctaText1="Discuss Your Shopify Project"
        ctaLink1="/contact#contact-section"
        ctaText2="View Shopify Projects"
        ctaLink2="/case-studies"
        imageSrc="/imgs/services/shopify-dev.webp"
        industry=""
        imgWidth={1060}
        imgHeight={792}
        subtitle="Shopify Development Services"
        subtitleStyle="bg-orange-500 text-white px-4 py-1 inline-block mb-4 rounded-full"
        btn1Variant="orange"
        btn2Variant="underline"
      />
      <WhyCustom
        paragraph={
          <>
            Shopify gives you a strong base. However, your business may need more than a theme and a few apps can offer. For example, a key workflow may take too much manual work, your tools may not sync data well, or a store feature may not fit how your buyers shop.
            <br />
            <br />
            Therefore, Crescentic helps you spot what needs to change and build a fix that fits your daily work.
          </>
        }
        cards={[
          {
            icon: "/imgs/services/shopify-icons/manual-work.webp",
            title: "A workflow takes too much manual work:",
            text: "First, we cut out repeat steps in tasks like stock transfers, restocks, or order handling.",
          },
          {
            icon: "/imgs/services/shopify-icons/feature-gap.webp",
            title: "Your store needs a feature standard apps don’t cover:",
            text: "Second, we add custom tools for your products, buyers, checkout, or business rules.",
          },
          {
            icon: "/imgs/services/shopify-icons/hard-to-manage.webp",
            title: "Your storefront is hard to manage or grow:",
            text: "Third, we upgrade your theme layout and content tools so your team can make quick updates with ease.",
          },
        ]}
      />
      <ServicesGrid
        heading="Shopify Development Services"
        paragraph="From a small fix to a full build, our Shopify development services fit your goals, current tools, and growth plans."
        services={[
          {
            icon: "/imgs/services/shopify-icons/custom-themes.webp",
            title: "Custom Shopify themes",
            text: "First, we build a new Shopify theme or upgrade your current one. In addition, we shape layouts, sections, and content blocks around your products and brand.",
          },


          {
            icon: "/imgs/services/shopify-icons/speed-optimization.webp",
            title: "Shopify speed optimization",
            text: "In addition, we find what slows your storefront down and fix it. As a result, your theme code, images, and scripts load much faster.",
          },

          {
            icon: "/imgs/services/shopify-icons/integrations.webp",
            title: "Shopify integrations",
            text: "Also, we link Shopify with the tools and systems your team relies on. First, we check your data and workflow needs before we map out the right sync setup.",
          },

          {
            icon: "/imgs/services/shopify-icons/support.webp",
            title: "Ongoing Shopify support",
            text: "Finally, you get help with bug fixes, new features, and platform updates after launch.",
          },


          {
            icon: "/imgs/services/shopify-icons/migration.webp",
            title: "Shopify migration",
            text: "Meanwhile, we help you move to Shopify from another platform with a clear plan. Specifically, we cover store data, URLs, redirects, and launch checks.",
          },

          {
            icon: "/imgs/services/shopify-icons/headless.webp",
            title: "Headless Shopify development",
            text: "Similarly, we build a custom storefront on Shopify’s commerce engine when your project needs a different front-end setup.",
          },

          {
            icon: "/imgs/services/shopify-icons/shopify-plus.webp",
            title: "Shopify Plus development",
            text: "Furthermore, we extend Shopify Plus stores with custom tools and workflows. At the same time, we make sure everything fits platform and checkout rules.",
          },
          {
            icon: "/imgs/services/shopify-icons/custom-apps.webp",
            title: "Custom Shopify apps",
            text: "Next, we build store-specific apps and tools for workflows that off-the-shelf apps cannot handle. For instance, this includes stock rules, buyer portals, and other daily tasks.",
          },
        ]}
      />
      <FeaturedCaseStudies
        heading="Shopify Projects Built Around Real Store Needs"
        paragraph=""
        paddingTop="48px"
        studies={[
          {
            image: "/imgs/case-study/cs11-img4.png",
            title: "Xebec: Shopify Plus checkout insurance",
            text: "We replaced a third-party shipping cover app with a custom Shopify Plus checkout tool. Consequently, Xebec gained full control over its shipping protection flow and cut out per-order fees.",
            buttonText: "View the Xebec case study",
            link: "/case-studies/xebec",
          },
          {
            image: "/imgs/case-study/Olaroma_thumbnail.webp",
            title: "Olaroma: Shopify UX & CRO redesign",
            text: "We redesigned Olaroma’s Shopify product pages to improve product storytelling and purchase confidence. As a result, shoppers find key details faster and buy with more trust.",
            buttonText: "View the Olaroma case study",
            link: "/case-studies/olaroma",
          },
          {
            image: "/imgs/case-study/infinity-thumbnail.webp",
            title: "Infinity Computers: Custom Shopify 2.0 theme",
            text: "We built the Shopify storefront from the ground up using flexible sections, metafields, and metaobjects. As a result, the team can update dynamic content right inside Shopify Admin.",
            buttonText: "View the Infinity Computers case study",
            link: "/case-studies/infinity-computers",
          },
        ]}
      />
      <ProcessSection
        heading="Our Shopify Development Process"
        paddingTop="48px"
        steps={[
          {
            title: "Understand the need",
            text: "First, we discuss your business goals, your current store, and what success looks like.",
          },
          {
            title: "Define the solution",
            text: "Next, we map out the scope, tech plan, and timeline before any code is written.",
          },
          {
            title: "Build and review",
            text: "Then, we build the agreed features and share updates for your team to test and review.",
          },
          {
            title: "Launch and support",
            text: "Finally, we prep your site for launch and stay on hand for ongoing updates as your needs grow.",
          },
        ]}
      />
      <WhoWeWorkWith
        heading="Who We Work With for Shopify Development Services"
        paragraph="In fact, we partner with ecommerce teams that need Shopify development services beyond basic theme settings and app setups, including:"
        items={[
          "Growing brands with custom storefront or workflow needs",
          "Established retailers upgrading a current Shopify store",
          "Shopify Plus merchants with custom checkout or business rules",
          "Ecommerce teams linking Shopify with external tools",
          "Businesses planning a site move or a full store rebuild",
          "Service brands that want POD setup on their service based sites.",
        ]}
      />
      <CtaGradient
        heading="Tell Us What Your Shopify Store Needs"
        paragraph="Simply share the workflow, feature, or store issue you want to fix. Then, our Shopify development services team will review your goals and suggest a clear next step for your project."
        buttonText="Book a Shopify Consultation"
        buttonLink="/contact#contact-section"
        paddingBottom="0px"
      />
      <FaqSection
        heading="Shopify Development Services FAQs"
        icon="plus"
        faqs={[
          {
            question: "What does Shopify development include?",
            answer:
              "Our Shopify development services cover theme work, custom apps, system links, store moves, speed fixes, and ongoing tech support. Ultimately, the right scope depends on what your store needs to do.",
          },
          {
            question: "When does a Shopify store need custom development?",
            answer:
              "Custom development can help when your current theme or apps make an important task difficult. It also makes sense when you need features tailored to your products, buyers, or workflows.",
          },
          {
            question: "Can you build a custom Shopify app for my store?",
            answer:
              "Yes. Crescentic builds custom Shopify apps for store-specific needs. We review your workflow, data rules, and Shopify’s capabilities before recommending a build path.",
          },
          {
            question: "Can you improve my existing Shopify theme?",
            answer:
              "Yes. We can work within your current theme to add features, improve layouts, or fix storefront bugs. We start by reviewing the theme and your goals.",
          },
          {
            question: "Can you integrate Shopify with our other systems?",
            answer:
              "Yes. We can assess how to connect Shopify with the tools your business relies on. The scope depends on the systems involved, the data that needs to sync, and how each system handles it.",
          },
          {
            question: "How do we choose the right Shopify agency or developer?",
            answer:
              "Look for relevant experience with projects like yours, whether you need a theme update, a custom app, or a Shopify Plus build. Ask for examples of their work, how they scope and price projects, and what support they provide after launch.",
          },
          {
            question: "How much do Shopify development services cost?",
            answer:
              "Costs depend on the scope and technical complexity of your project. A theme update or speed fix will generally require less work than a custom app, complex integration, or full store build. We define the scope and timeline before development begins.",
          },
          {
            question: "How do you help improve Shopify SEO and conversion rates?",
            answer:
              "We can review your store’s structure, URLs, redirects, and storefront performance as part of a development project. We also build and improve theme layouts around your products and buyers, making the store easier to navigate and manage.",
          },
          {
            question: "Can you integrate AI tools into our Shopify store?",
            answer:
              "We can assess whether an AI tool fits your store and workflow needs. The scope depends on the tool, the data it uses, and how it connects with Shopify.",
          },
          {
            question: "What Shopify checkout customizations require Shopify Plus?",
            answer:
              "It depends on what you want to change. Shopify supports some checkout and account add-ons on standard plans, while deeper changes to checkout information, shipping, and payment steps require Shopify Plus. We check your goals against your plan before proposing a solution.",
          },
          {
            question: "Can you migrate our store to Shopify?",
            answer:
              "Yes. Depending on your current platform, a migration plan can cover products, customers, orders, pages, and URL redirects. We also plan launch checks to help manage the transition.",
          },
          {
            question: "Do you provide Shopify maintenance and support?",
            answer:
              "Yes. We provide help with bug fixes, updates, and new features after launch. Support can be shaped around your store’s needs.",
          },
        ]}
      />
      <Contactsec />
    </>
  );
}
