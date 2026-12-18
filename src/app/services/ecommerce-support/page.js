import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
    openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/ecommerce-support" },
    title: "Ecommerce Support, Updates & Fixes by Crescentic",
    description:
        "Ecommerce support for Shopify, Magento, WooCommerce, and BigCommerce stores. Get maintenance, troubleshooting, updates, and improvements from Crescentic.",
    alternates: {
        canonical: "https://www.crescenticdigital.com/services/ecommerce-support",
    },
    keywords: [
        "ecommerce support",
        "ecommerce support services",
        "ecommerce maintenance",
        "ecommerce store updates",
        "ecommerce bug fixes",
        "Shopify support",
        "Magento support",
        "WooCommerce support",
        "BigCommerce support",
    ],
};


import React from "react";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import AiBanner from "@/app/components/ai-video-production/AiBanner";
import SplitText from "@/app/components/global-components/split-text/splittext";
import StepsTimeline from "@/app/components/global-components/steps-timeline/stepstimeline";
import CtaGradient from "@/app/components/global-components/cta-gradient/ctagradient";
import Link from "next/link";
import WhyCustom from "@/app/components/global-components/why-custom/whycustom";
import ServicesGrid from "@/app/components/global-components/services-grid/servicesgrid";
import SplitCaseStudies from "@/app/components/global-components/split-case-studies/splitcasestudies";
import CtaGradientVertical from "@/app/components/global-components/cta-gradient-vertical/ctagradientvertical";
import TestimonialCarouselMagento from "@/app/components/global-components/testimonial-magento/testimonial-magento";
import WhatWeBuild from "@/app/components/global-components/what-we-build/whatwebuild";
import WhoWeWorkWith from "@/app/components/global-components/who-we-work-with/whoweworkwith";
import PlatformSupport from "@/app/components/global-components/platform-support/platformsupport";
import SupportCoverage from "@/app/components/global-components/support-coverage/supportcoverage";

export default function EcommerceSupport() {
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
                title="Ecommerce Support Services"
                description={<>
                    Reliable <strong>ecommerce support</strong> keeps your store fast, safe, and ready for customers. Crescentic helps online stores fix issues, manage updates, and improve daily performance.
                    <br />
                    <br />
                    At the start, we agree on the work, contact method, and working hours. Next, we review each request and explain the next step. During the work, you receive clear updates.
                </>}
                ctaText1="Request A Support Review"
                ctaLink1="/contact#contact-section"
                ctaText2="Discuss Ongoing Support"
                ctaLink2="/contact#contact-section"
                imageSrc="/imgs/services/ecommerce-support-services/ecom-support-right.webp"
                industry=""
                imgWidth={1454}
                imgHeight={802}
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
                    { icon: "/imgs/services/magento/badge-magento-code.webp", label: "Quick Issue Resolution" },
                    { icon: "/imgs/services/shopify-icons/badge-custom-development.webp", label: "Safe Updates And Changes" },
                    { icon: "/imgs/services/shopify-icons/badge-reliable-secure.webp", label: "Stable And Secure Store" },
                    { icon: "/imgs/services/shopify-icons/badge-long-term-support.webp", label: "Flexible And Ongoing Support" },
                ]}
                paddingBottom="40px"
                badgeIconSize={"40"}
            />

            <WhatWeBuild
                heading="How We Deliver Ecommerce Support"
                numbered
                bgColor="#FFF0E4"
                centerHeading
                fullWidth
                items={[
                    {
                        title: "We Agree On The Work Process",
                        text: <>At kickoff, we confirm your main contacts and preferred channel. We also agree on access, working hours, and request steps.<br /><br />As a result, your team knows who to contact. Everyone also knows how each task will move forward.</>,
                    },
                    {
                        title: "We Review Each Request",
                        text: <>When a request arrives, we record the issue and the affected store area. Screenshots and error messages can help us find the cause faster.<br /><br />However, we will tell you if we need more details or access.</>,
                    },
                    {
                        title: "We Confirm The Scope And Priority",
                        text: <>Next, we review the effect on your business. We also check the work needed to solve the issue.<br /><br />After that, we confirm the scope and share an estimated time. If we need to investigate first, we explain that step clearly.</>,
                    },
                    {
                        title: "We Complete The Agreed Work",
                        text: <>Once you approve the scope, we begin the task. We work within the agreed plan and keep you informed.<br /><br />If we find extra work, we explain the reason. Then, we agree on the next step before adding it.</>,
                    },
                    {
                        title: "We Check The Result",
                        text: <>After the work is complete, we test the change. The checks depend on your platform and the risk of the update.<br /><br />Finally, we explain what changed and what we checked. You also receive any needed follow-up notes.</>,
                    },
                    {
                        title: "We Review Ongoing Support",
                        text: <>For monthly support, we review open tasks on a set schedule. We also discuss your next priorities.<br /><br />This keeps fixes and store updates easy to track. It can also prevent small issues from becoming larger problems.</>,
                    },
                ]}
            />
            <WhoWeWorkWith
                dark
                fullWidth
                heading="Ecommerce Support and Accountability"
                paragraph={<>
                    Many store teams work across time zones. Because of this, we agree on working hours and contact methods at the start.
                    <br /><br />
                    We also separate reply time from fix time. A reply confirms that we received your request. It also explains what happens next.
                    <br /><br />
                    Fix time depends on the issue, store access, and outside tools. Some tasks need more research before work can begin.
                </>}
                listIntro="For each request, we aim to explain:"
                items={[
                    "Who owns the task",
                    "What details or access we need",
                    "What work is included",
                    "When you will receive the next update",
                    "What we completed and checked",
                ]}
                note="Any fixed reply time or emergency cover should appear in the written support plan."
            />

            <PlatformSupport />
            <SupportCoverage
                items={[
                    "Bug fixes and issue checks",
                    "Theme, app, plugin, and extension updates",
                    "Checkout and store flow fixes",
                    "Payment and data link issues",
                    "New store features",
                    "Speed and performance checks",
                    "Security and maintenance tasks",
                    "Testing after updates",
                ]}
            />
            <SplitText
                heading="Is Ecommerce Support Right for Your Team?"
                paragraphs={[
                    "This service suits teams that need help with a live online store. It can support regular fixes, updates, system links, and store improvements.",
                    "It can also give your team extra developer support when needed. As a result, your internal team can focus on sales and daily operations.",
                    <>If you are unsure what help you need,{" "}
                        <Link href="/contact#contact-section" className="underline underline-offset-2 hover:text-orange-500">contact Crescentic Digital</Link>. Share your platform, issue, and main goal with us.</>,
                ]}
                backgroundColor="bg-[linear-gradient(44.2deg,#000000_-9.78%,#FF7200_257.88%,#000000_339.42%)]"
                color="text-white"
                headingMaxWidth="300px"
            />


            <FaqSection
                heading="Ecommerce Support FAQs"
                icon="plus"
                faqs={[
                    {
                        question: "Can you support a store built by another agency?",
                        answer:
                            "Yes. We first check the store, access, documents, and current setup. If anything is missing, we tell you what we need.",
                    },
                    {
                        question: "How quickly will you reply?",
                        answer:
                            "We agree on reply times and working hours at the start. After that, fix time depends on the issue and its priority.",
                    },
                    {
                        question: "Do you guarantee a fix time?",
                        answer:
                            "We share an estimated time after we understand the work. If research is needed, we explain that step first.",
                    },
                    {
                        question: "Can you change the live store?",
                        answer:
                            "Some small changes may be safe to make live. However, larger changes may need backups, testing, and a safe release plan.",
                    },
                    {
                        question: "What if we have no staging site?",
                        answer:
                            "We explain the risk before changing the live store. Depending on the task, we may suggest a backup or a smaller first step.",
                    },
                    {
                        question: "Can ongoing ecommerce support include new features?",
                        answer:
                            "Yes, if the feature fits the agreed plan. Larger features can be reviewed and priced as separate work.",
                    },
                ]}
            />


            <CtaGradient
                centered
                heading="Discuss Ecommerce Support for Your Store"
                paragraph={<>
                    Tell us which platform you use and what you need help with. Also explain how the issue affects your store.
                    <br />
                    We will review the details and suggest the next step.
                </>}
                buttonText="Request A Support Review"
                buttonLink="/contact#contact-section"
                gradient="linear-gradient(42.15deg, #FF7200 -25.58%, #000000 34.89%, #FF7200 152.76%, #000000 348.92%)"
            />
            <Contactsec />
        </>
    );
}
