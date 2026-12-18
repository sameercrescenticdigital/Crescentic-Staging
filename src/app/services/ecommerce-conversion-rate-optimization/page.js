import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/ecommerce-conversion-rate-optimization" },
    title: "Ecommerce Conversion Rate Optimization – Crescentic",
    description:
        "Ecommerce conversion rate optimization to cut cart drop offs and checkout friction. Get a clear, data led CRO plan for your store with Crescentic.",
    alternates: {
        canonical: "https://www.crescenticdigital.com/services/ecommerce-conversion-rate-optimization",
    },
    keywords: [
        "Ecommerce Conversion Rate Optimization",
        "ecommerce CRO",
        "conversion funnel analysis",
        "product page optimization",
        "landing page optimization",
        "cart and checkout optimization",
        "mobile conversion optimization",
        "user behavior analysis",
        "A/B testing",
    ],
    other: {
        "focus-keyword": "Ecommerce Conversion Rate Optimization",
    },
};

import React from "react";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import AiBanner from "@/app/components/ai-video-production/AiBanner";
import CtaGradient from "@/app/components/global-components/cta-gradient/ctagradient";
import Link from "next/link";
import WhyCustom from "@/app/components/global-components/why-custom/whycustom";
import ServicesGrid from "@/app/components/global-components/services-grid/servicesgrid";
import SplitCaseStudies from "@/app/components/global-components/split-case-studies/splitcasestudies";
import CtaGradientVertical from "@/app/components/global-components/cta-gradient-vertical/ctagradientvertical";
import FunnelSection from "@/app/components/global-components/funnel-section/funnelsection";
import TestimonialCardsSlider from "@/app/components/global-components/testimonial-cards-slider/TestimonialCardsSlider";
import ProcessSection from "@/app/components/global-components/process-section/processsection";

export default function EcommerceCRO() {
    return (
        <>
            <AiBanner
                title="Ecommerce Conversion Rate Optimization That Helps More Visitors Buy"
                description={<>
                    Crescentic provides <strong>ecommerce conversion rate optimization </strong> to help you turn more visits into orders. Your store may already get traffic, yet too many shoppers leave before they buy. For example, they may struggle to pick a product, get its value, shop on mobile, or finish checkout.
                </>}
                ctaText1="Request A CRO Consultation"
                ctaLink1="/contact#contact-section"
                ctaText2="View Our Ecommerce Work"
                ctaLink2="/case-studies"
                imageSrc="/imgs/services/ecommerce-cro/ecommerce-cro-right.webp"
                industry=""
                imgWidth={1342}
                imgHeight={674}
                subtitle=""
                subtitleStyle="bg-orange-500 text-white px-4 py-1 inline-block mb-4 rounded-full"
                btn1Variant="orange"
                btn2Variant="underline"
                backgroundImage="/imgs/services/new-pages-banner.webp"
                bgCover
                bgPosition="right center"
                bgOverlay
                bgPositionMobile="center"
            />
            <WhyCustom
                trustText={""}
                heading=""
                paragraph={""}
                cards={[
                ]}
                badges={[
                    { icon: "/imgs/services/ecommerce-cro/badge-cro-reviews-data.webp", label: "Data-led store reviews" },
                    { icon: "/imgs/services/ecommerce-cro/badge-cro-product-page.webp", label: "Product page improvements" },
                    { icon: "/imgs/services/ecommerce-cro/badge-cro-ux.webp", label: "Checkout and mobile UX" },
                    { icon: "/imgs/services/ecommerce-cro/badge-cro-testing.webp", label: "Testing when data support its" },
                ]}

            />
            <FunnelSection
                heading="Find Where Shoppers Drop Off"
                paragraphs={[
                    "More traffic will not fix a product page that leaves key questions open or a checkout that feels hard to use. First, we look at the path from landing page to buy. Then, we spot where visitors pause, leave, or hit a snag.",
                    "In addition, the review can cover product pages, category pages, landing pages, cart, checkout, forms, and the mobile shopping experience.",
                ]}
            />

            <ServicesGrid
                heading="Ecommerce Conversion Rate Optimization Services Built Around Your Store"
                paragraph=""
                services={[
                    {
                        icon: "/imgs/services/magento/svc-custom-development.webp",
                        title: "Conversion funnel analysis",
                        text: "First, we review the steps shoppers take through your store to spot where they leave or hit friction. As a result, your team gets a clearer view of which pages and steps need work first.",
                    },
                    {
                        icon: "/imgs/services/magento/svc-b2b-ecommerce.webp",
                        title: "Product page and landing page optimization",
                        text: "Next, we check how fast visitors grasp the product, compare choices, find key facts, and act. Then, we suggest edits to copy, layout, trust cues, visuals, and calls to action.",
                    },
                    {
                        icon: "/imgs/services/magento/svc-erp-integrations.webp",
                        title: "Cart and checkout improvements",
                        text: "Furthermore, we look at the steps between adding an item to the cart and placing the order. Consequently, our ideas focus on making costs, choices, and next steps easy to follow.",
                    },
                    {
                        icon: "/imgs/services/magento/svc-upgrades-extensions.webp",
                        title: "Mobile conversion optimization",
                        text: "Meanwhile, we check how the store works on small screens, including menus, product info, layout, and buy buttons. As a result, your team can rank mobile fixes using shopper behavior and data.",
                    },
                    {
                        icon: "/imgs/services/magento/svc-performance-support.webp",
                        title: "User behavior analysis and testing",
                        text: "Finally, when analytics and behavior data are ready, we use them to see how shoppers use the store. In addition, we can plan A/B tests for pages or parts when traffic and test rules allow a fair test.",
                    },
                ]}
            />

            <SplitCaseStudies
                heading="Ecommerce Conversion Rate Optimization Work For Brands"
                studies={[
                    {
                        image: "/imgs/case-study/Olaroma_thumbnail.webp",
                        imageAlt: "Olaroma Shopify product page redesign",
                        title: "Olaroma · Product page CRO",
                        text: "For Olaroma, we rebuilt a product page around how shoppers decide to buy. As a result, the work focused on product gains, page order, trust, photos, reviews, and the main buy button.",
                        buttonText: "See the Olaroma CRO case study",
                        link: "/case-studies/olaroma",
                    },
                    {
                        image: "/imgs/case-study/Issa-Online-img.png",
                        imageAlt: "ISSA Online conversion-focused website redesign",
                        title: "ISSA Online · Conversion-focused redesign",
                        text: "Similarly, for ISSA Online, the conversion-focused redesign improved user flow, clarity, mobile fit, and calls to action across sign-up. Consequently, visitors had a smoother path to enroll.",
                        buttonText: "Read the ISSA Online case study",
                        link: "/case-studies/issa-online",
                    },
                ]}
            />
            <TestimonialCardsSlider />

            <ProcessSection
                heading="A Practical Process For Improving Conversions"
                steps={[
                    {
                        title: "Understand your goals",
                        text: "First, we learn what you want visitors to do and which store pages matter most.",
                    },
                    {
                        title: "Review the evidence",
                        text: "Next, we check analytics, heatmaps, and session recordings such as with tools like Microsoft Clarity alongside store pages and analytics data to spot friction.",
                    },
                    {
                        title: "Prioritize the work",
                        text: "Then, we rank fixes by fit for shoppers, business goals, and build effort.",
                    },
                    {
                        title: "Implement and measure",
                        text: "Finally, we help ship agreed fixes and check what data shows after launch.",
                    },
                ]}
            />
            <CtaGradientVertical
                heading="Is Ecommerce Conversion Optimization Right For Your Store?"
                paragraphs={[
                    "This service fits ecommerce teams that already have traffic and want a better path from product view to checkout. For example, it helps when shoppers leave key pages, mobile feels hard to use, or your team needs a clear way to pick fixes.",
                    <>In addition, if the work needs code changes, Crescentic can support stores on{" "}
                        <Link href="/services/shopify-development-services">Shopify</Link> and{" "}
                        <Link href="/services/magento-development">Magento</Link>.</>,
                ]}
                buttonText="Book a Magento consultation"
                buttonLink="/contact#contact-section"
                paddingTop="40px"
            />
            <FaqSection
                heading="Ecommerce Conversion Rate Optimization Questions"
                icon="plus"
                faqs={[
                    {
                        question: "What does ecommerce conversion rate optimization include?",
                        answer:
                            "First, it can cover funnel checks, product and landing page reviews, cart and checkout fixes, mobile checks, behaviour reviews, and test plans. However, the exact scope depends on your store and goals.",
                    },
                    {
                        question: "Do we need more traffic before investing in CRO?",
                        answer:
                            "Not always, because a review can find useful wins with the traffic you have now. However, traffic volume can affect whether a test gives a reliable result.",
                    },
                    {
                        question: "How long does CRO take?",
                        answer:
                            "It depends on your store, data access, page count, and planned changes. Therefore, we set a clear scope and tracking plan before work starts.",
                    },
                    {
                        question: "Can you work with our existing ecommerce platform?",
                        answer:
                            "Yes, because we review your current setup first. As a result, we recommend fixes that fit your platform, store flows, and tech needs.",
                    },
                ]}
            />
            <CtaGradient
                centered
                heading="Turn More Store Visits Into Purchase Opportunities"
                paragraph="Tell us where shoppers get stuck, or share the page you want us to review. Then, we will learn about your store and suggest a clear next step."
                buttonText="Request A CRO Consultation"
                buttonLink="/contact#contact-section"
                secondaryText="Request A Free Initial Review"
                secondaryLink="/contact#contact-section"
                gradient="linear-gradient(42.15deg, #FF7200 -25.58%, #000000 34.89%, #FF7200 152.76%, #000000 348.92%)"
            />
            <Contactsec />
        </>
    );
}
