export const metadata = {
    title: "Shopify B2B Development & Wholesale | Crescentic Digital",
    description:
        "Build a Shopify B2B and wholesale experience around your buyer workflows, pricing, and systems. Discuss your project with Crescentic Digital.",
    alternates: {
        canonical: "https://www.crescenticdigital.com/services/shopify-b2b-development",
    },
    keywords: [
        "Shopify B2B",
        "Shopify B2B development",
        "Shopify wholesale",
        "Shopify Plus B2B",
        "Shopify wholesale store",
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
import WhatWeBuild from "@/app/components/global-components/what-we-build/whatwebuild";
import SplitText from "@/app/components/global-components/split-text/splittext";
import FeaturedCaseStudies from "@/app/components/global-components/featured-case-studies/featuredcasestudies";
import StepsTimeline from "@/app/components/global-components/steps-timeline/stepstimeline";
import Link from "next/link";

export default function ShopifyDevelopmentB2B() {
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
                title="Shopify B2B & Wholesale Development"
                description={"When a buyer needs 12 more cases, can they order on their own? Crescentic Digital builds Shopify B2B stores so buyers can log in, see their own prices, buy by the case, and reorder fast."}
                ctaText1="Discuss your wholesale project"
                ctaLink1="/contact#contact-section"
                ctaText2="View our Shopify work"
                ctaLink2="/case-studies"
                imageSrc=""
                industry=""
                imgWidth={1060}
                imgHeight={792}
                subtitle="Shopify Development Services"
                subtitleStyle="bg-orange-500 text-white px-4 py-1 inline-block mb-4 rounded-full"
                btn1Variant="orange"
                btn2Variant="underline"
                backgroundImage="/imgs/services/shopify-b2b.webp"
                bgCover
                bgPosition="right center"
                bgOverlay

            />
            <SplitText />
            <WhatWeBuild />
            <SplitText
                boxed
                heading="When does Shopify Plus make sense for Shopify B2B?"
                paragraphs={[
                    "You can sell B2B on Shopify Basic, Grow, or Advanced. However, Shopify Plus makes sense when your deals need strict rules. For example, Plus lets you link a price list to one branch or take a deposit at checkout.",
                    <>
                        First, we check a sample price list, your payment terms, and your account setup. Then, we show you which Shopify plan fits best and where Plus adds value.{" "}
                        <a href="https://www.shopify.com/pricing" target="_blank" rel="noopener noreferrer">Compare wholesale features by plan</a>.
                    </>,
                ]}
            />
            <FeaturedCaseStudies
                paragraph=""
                heading="Shopify B2B projects"
                textAlign="left"
                studies={[
                    {
                        image: "/imgs/case-study/cs11-img4.png",
                        title: "Xebec · Shopify Plus checkout",
                        text: "We built a custom shipping cover app for Xebec’s Shopify Plus store and tuned its warranty steps. As a result, the team gained more control over how they sell add-ons at checkout.",
                        buttonText: "Read the Xebec Case Study",
                        link: "/case-studies/xebec",
                    },
                    {
                        image: "/imgs/case-study/Olaroma_thumbnail.png",
                        title: "Olaroma · Shopify product page redesign",
                        text: "We redesigned Olaroma’s Shopify product pages to improve product storytelling and purchase confidence. As a result, shoppers find key details faster and buy with more trust.",
                        buttonText: "Read the Olaroma Case Study",
                        link: "/case-studies/olaroma",
                    },
                    {
                        image: "/imgs/case-study/infinity-thumbnail.webp",
                        title: "Infinity Computers · Custom storefront",
                        text: "We built a custom Shopify theme with clean fields for product specs and page text. Therefore, the Infinity Computers team can update details in Shopify without touching theme code.",
                        buttonText: "Read Infinity Computers Case Study",
                        link: "/case-studies/infinity-computers",
                    },
                ]}
            />
            <StepsTimeline />
            <CtaGradient
                heading="Let’s map your next wholesale order"
                paragraph="Tell us how a wholesale buyer places an order today. For example, does your team spend the most time checking prices, checking stock, or typing in orders? Then, we will use that example to show you what to build first."
                buttonText="Discuss your wholesale project"
                buttonLink="/contact#contact-section"
            />
            <FaqSection
                heading="What People Ask Frequently"
                icon="plus"
                faqs={[
                    {
                        question: "Can we add wholesale to our current Shopify store?",
                        answer: (
                            <>
                                Yes. First, we will check your theme, apps, and checkout to see how trade buyers can order next to retail shoppers. In addition, if you also need a full site redesign, check out our{" "}
                                <Link href="/services/shopify-development-services" className="text-orange-600 underline">
                                    Shopify development services
                                </Link>
                                .
                            </>
                        ),
                    },
                    {
                        question: "Can different branches of the same buyer get different prices?",
                        answer:
                            "Yes, because Shopify Plus lets you link a price list to a single branch. For instance, if a buyer has two shops with different deals, staff at each shop only see the goods and prices for their site.",
                    },
                    {
                        question: "How much does a wholesale store cost to build?",
                        answer:
                            "The main costs depend on your pricing rules, store design, and system links. For example, a store with one wholesale price list costs less than one that pulls live prices and stock from an ERP. Simply send us a sample price list and a past order to get a clear quote.",
                    },
                ]}
            />
            <Contactsec />
        </>
    );
}
