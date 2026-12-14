export const metadata = {
  title: "Magento Development Services for Enterprise | Crescentic",
  description:
    "Magento development services for enterprise commerce. Build custom B2B workflows, integrations, upgrades, and features for complex stores.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/magento-development",
  },
  keywords: [
    "Magento development services",
    "Magento Services",
    "magento website development",
    "magento custom development",
    "magento theme design",
    "magento upgrade",
    "Magento Extension Development",
    "magento security",
    "magento maintenance",
    "magento speed optimization",
    "magento integration",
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
import SplitText from "@/app/components/global-components/split-text/splittext";
import WhatWeBuild from "@/app/components/global-components/what-we-build/whatwebuild";
import FeaturedCaseStudies from "@/app/components/global-components/featured-case-studies/featuredcasestudies";
import StepsTimeline from "@/app/components/global-components/steps-timeline/stepstimeline";
import CtaGradient from "@/app/components/global-components/cta-gradient/ctagradient";
import Link from "next/link";
import WhyCustom from "@/app/components/global-components/why-custom/whycustom";
import ServicesGrid from "@/app/components/global-components/services-grid/servicesgrid";
import SplitCaseStudies from "@/app/components/global-components/split-case-studies/splitcasestudies";
import CtaGradientVertical from "@/app/components/global-components/cta-gradient-vertical/ctagradientvertical";

export default function MagentoDevelopment() {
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
        title="Magento Development Services for Enterprise Commerce"
        description={<>
          When your store has complex catalogs, business buyers, or tools that need to share data, standard features may not fit the way you work. Crescentic provides <strong>Magento development services</strong> for teams that need custom features, B2B workflows, system links, and ongoing updates to Magento or Adobe Commerce.
          <br />
          <br />
          First, bring us a real store challenge. Next, we will review your workflow and learn what your team needs. Then, we will suggest a clear next step.
        </>}
        ctaText1="Book a Magento consultation"
        ctaLink1="/contact#contact-section"
        ctaText2="View our Magento case studies"
        ctaLink2="/case-studies"
        imageSrc=""
        industry=""
        imgWidth={1060}
        imgHeight={792}
        subtitle="Magento Development Services"
        subtitleStyle="bg-orange-500 text-white px-4 py-1 inline-block mb-4 rounded-full"
        btn1Variant="orange"
        btn2Variant="underline"
        backgroundImage="/imgs/services/magento/magento-banner.webp"
        bgCover
        bgPosition="right center"
        bgOverlay

      />
      <WhyCustom
        trustText={""}
        heading=""
        paragraph={""}
        cards={[
        ]}
        badges={[
          { icon: "/imgs/services/magento/badge-magento.webp", label: "Magento and Adobe Commerce" },
          { icon: "/imgs/services/magento/badge-magento-customer.webp", label: "B2B commerce experience" },
          { icon: "/imgs/services/magento/badge-magento-code.webp", label: "Custom development" },
          { icon: "/imgs/services/magento/badge-magento-long.webp", label: "Long-Term partnership" },
        ]}

      />
      <SplitText
        heading="Make complex commerce workflows easier to manage"
        paragraphs={[
          "A B2B buyer may need account approval, custom pricing, and a fast way to place a large order. In addition, your team may need stock, products, and orders to stay in sync across Magento and your other tools.",
          "Therefore, we build around those exact needs. First, we map out how your process works today. After that, we show which Magento features, custom tools, or system links can make it run better.",
        ]}
        backgroundColor="bg-[#fff]"
      />
      <ServicesGrid
        heading="Magento and Adobe Commerce development services"
        paragraph=""
        services={[
          {
            icon: "/imgs/services/magento/svc-custom-development.webp",
            title: "Custom Magento development",
            text: "First, we build custom features for tasks your current store cannot handle. For example, this can include buyer accounts, catalog rules, checkout steps, admin tools, and other store-specific features.",
          },
          {
            icon: "/imgs/services/magento/svc-b2b-ecommerce.webp",
            title: "Magento B2B ecommerce development",
            text: (
              <>
                Next, we build B2B buying flows around buyer groups, custom pricing, catalogs, account approval, and bulk orders. In addition, you can see our{" "}
                <Link href="/services/b2b-ecommerce-development" className="underline underline-offset-2 hover:text-orange-600">
                  B2B ecommerce development services
                </Link>{" "}
                to learn more about the workflows we support.
              </>
            ),
          },
          {
            icon: "/imgs/services/magento/svc-erp-integrations.webp",
            title: "ERP and system integrations",
            text: "Also, we link Magento with the tools you use to track products, buyers, stock, and orders. Before any code is written, we map out your data and workflows so the sync fits your daily work.",
          },
          {
            icon: "/imgs/services/magento/svc-upgrades-extensions.webp",
            title: "Magento upgrades and extensions",
            text: "Meanwhile, we check your current Magento version, custom code, and add-ons before planning an upgrade or new feature. As a result, you will know the scope, risks, and testing needs before work starts.",
          },
          {
            icon: "/imgs/services/magento/svc-performance-support.webp",
            title: "Performance, maintenance, and support",
            text: "Finally, we find what slows your site down, fix bugs, and plan new updates. Then, we rank the work based on its root cause and what your store needs most.",
          },
        ]}
      />
      <SplitCaseStudies
        heading="Magento B2B work: AveneDerm and RF Salon"
        studies={[
          {
            image: "/imgs/case-study/avenederm-magento-card.webp",
            imageAlt: "AveneDerm Magento B2B store homepage on a laptop",
            title: "AveneDerm · Magento B2B platform",
            text: "AveneDerm needed a store for skin doctors, pharmacies, and clinics. As a result, Crescentic built a custom Magento B2B site with buyer group pricing, account approval, stock updates, and bulk ordering.",
            buttonText: "See How We Built It",
            link: "/case-studies/avenederm",
          },
          {
            image: "/imgs/case-study/rfsalon-magento-card.webp",
            imageAlt: "RF Salon Magento B2B store homepage on a laptop",
            title: "RF Salon · Magento B2B ordering",
            text: "Similarly, RF Salon needed a better way for salon pros and trade buyers to order in bulk. Because its store now has custom B2B flows, it supports buyer-specific pricing, business account approval, bulk orders, and fast reorders.",
            buttonText: "Read the RF Salon case study",
            link: "/case-studies/rfsalon",
          },
        ]}
      />



      <StepsTimeline
        heading="A clear path from requirements to release"
        steps={[
          {
            title: "",
            text: "First, walk through a real workflow so we see how a buyer places an order or how your team runs a store task today.",
          },
          {
            title: "",
            text: "Next, agree on the scope so we can spot what Magento can do out of the box and where custom work is needed.",
          },
          {
            title: "",
            text: "Then, build and test to the agreed plan across the storefront, admin, and system workflows.",
          },
          {
            title: "",
            text: "Finally, plan the release with your team and map out any follow-up updates.",
          },
        ]}
      />
      <CtaGradientVertical
        heading="Is Magento development services right for your team?"
        paragraphs={[
          <>We partner with established retailers, enterprise teams, and B2B brands that need <strong>Magento development services</strong> for complex catalogs, custom pricing, buyer workflows, system links, or ongoing site updates.
          </>,
          <>Although a custom build takes planning, you can also review our{" "}
            <Link href="/services/b2b-ecommerce-development">B2B ecommerce development service</Link>{" "}
            if you are weighing a larger B2B build.</>,
        ]}
        buttonText="Book a Magento consultation"
        buttonLink="/contact#contact-section"
      />
      <FaqSection
        heading="Magento development services questions"
        icon="plus"
        faqs={[
          {
            question: "Can you extend our existing Magento store?",
            answer:
              "Yes, because we review your current setup first. Consequently, that review helps us spot where custom features, system links, or code updates can help your team work faster.",
          },
          {
            question: "Can Magento support B2B ordering?",
            answer:
              "Yes, because Magento stores can be set up and extended for business accounts, custom pricing, and bulk orders. However, the best setup depends on your buyer rules and current site.",
          },
          {
            question: "Can you connect Magento with our ERP?",
            answer:
              "Yes. First, we check the systems and data involved. Then, we map out a clean sync plan for your products, stock, buyers, and orders.",
          },
          {
            question: "How much does a Magento development project cost?",
            answer:
              "The cost depends on your scope, current store setup, system links, and testing needs. For example, a store with complex ERP sync needs more testing than a single feature build. Moreover, you can share a project brief or one real workflow, and our Magento development services team will show you what goes into an estimate.",
          },
        ]}
      />
      <CtaGradient
        heading="Book a Magento consultation"
        paragraph="Tell us what your team wants to improve, such as a B2B order flow, a system link, a site upgrade, or a technical issue. Consequently, our Magento development services team will review the details and recommend a practical next step."
        buttonText="Book your Magento consultation"
        buttonLink="/contact#contact-section"
      />
      <Contactsec />
    </>
  );
}
