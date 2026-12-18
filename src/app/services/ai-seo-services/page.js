import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
    openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/ai-seo-services" },
    title: "AI SEO Services for Google & AI Search | Crescentic Digital",
    description:
        "Improve your visibility on Google, ChatGPT and AI search with Crescentic Digital’s AI SEO services. Request a review of your website today.",
    alternates: {
        canonical: "https://www.crescenticdigital.com/services/ai-seo-services",
    },
    keywords: [
        "AI SEO services",
        "AI SEO agency",
        "answer engine optimization",
        "generative engine optimization",
        "AEO services",
        "GEO services",
        "AI search visibility",
        "ChatGPT SEO",
        "technical SEO",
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
import MetricsTable from "@/app/components/global-components/metrics-table/metricstable";
import FunnelSection from "@/app/components/global-components/funnel-section/funnelsection";
import WhyChooseCards from "@/app/components/global-components/why-choose-cards/whychoosecards";
import ProcessSection from "@/app/components/global-components/process-section/processsection";

// Bullet lines for text that sits inside a <p> (a <ul> is not allowed there)
const bullets = (list) =>
    list.map((t) => (
        <span key={t} className="block pl-4 -indent-4">
            &bull; {t}
        </span>
    ));

export default function AiSeoServices() {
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
                title="AI SEO Services For Google And AI Search"
                description={<>
                    Help customers find your business on Google, ChatGPT and other AI search platforms. Crescentic Digital offers <strong>AI SEO services</strong> to improve your site, content and search visibility.
                    <br />
                    <br />
                    We combine <Link href="/services/search-engine-optimization" className="underline underline-offset-2 hover:text-orange-500">search engine optimization</Link> with answer engine optimization (AEO) and generative engine optimization (GEO). Our goal is to help you attract relevant traffic and turn more visitors into leads.
                </>}
                ctaText1="Request An AI SEO Review"
                ctaLink1="/contact#contact-section"
                ctaText2="Discuss Your SEO Project"
                ctaLink2="/contact#contact-section"
                imageSrc="/imgs/services/ai-seo-services/ai-seo-right.webp"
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
                bgPositionMobile={"center"}
            />
            <WhyCustom
                trustText={""}
                heading=""
                paragraph={""}
                cards={[
                ]}
                badges={[
                    { icon: "/imgs/services/ai-seo-services/badge-search-visibility.webp", label: "Higher Search Visibility" },
                    { icon: "/imgs/services/ai-seo-services/badge-organic-traffic.webp", label: "More Organic Traffic" },
                    { icon: "/imgs/services/ai-seo-services/badge-qualified-leads.webp", label: "Qualified Leads" },
                    { icon: "/imgs/services/ai-seo-services/badge-unified-seo-plan.webp", label: "Unified SEO, AEO And GEO Plan" },
                ]}

            />
            <FunnelSection
                heading="What Are AI SEO Services?"
                paragraphs={[
                    "AI SEO helps your business appear in search results and AI generated answers.",
                    "For example, a buyer may ask ChatGPT to recommend an ecommerce agency. Another may search Google and see an AI Overview before clicking a link.",
                    "Your site needs to give both buyers and search systems clear information about your business.",
                    "As your AI SEO agency, we review where your brand appears today. We also look at your competitors to find gaps and plan the work ahead.",
                ]}
                image="/imgs/services/ai-seo-services/ai-seo-process.webp"
                imageAlt="AI SEO services process: business goals and AI search benchmarking, AI SEO and search visibility audit, AI search competitor intelligence, AI-optimized content strategy, integrated SEO, AEO, and GEO strategy, AI SEO implementation and authority building, and AI visibility, conversions, and ROI measurement"
                imageWidth={646}
                imageHeight={530}
            />

            <WhatWeBuild
                heading="What Our AI SEO Services Include"
                paragraph="Every site has different needs. We start with your search data, content and business goals. Then, we build a plan around the changes that matter most."
                numbered
                bgColor="#FFF0E4"
                centerHeading
                fullWidth
                items={[
                    {
                        title: "AI Search Visibility Audit",
                        text: <>Find out how AI platforms view your business.<br /><br />We test questions your buyers may ask on ChatGPT, Perplexity and Google AI search. For each question, we check which brands and pages appear.<br /><br />Your audit can cover:{bullets(["Brand mentions and website links", "Competitors named in AI answers", "Pages that AI platforms cite", "Buyer questions where your brand is missing", "Technical issues that limit access to your site"])}<br />Based on our findings, we give you a list of priorities so your team knows what to fix first.</>,
                    },
                    {
                        title: "Answer Engine Optimization (AEO)",
                        text: <>Buyers want clear answers to their questions.<br /><br />Our answer engine optimization services help you make those answers easy to find. We improve page headings, product details and service descriptions.<br /><br />For example, a B2B supplier can explain product specs, order sizes and delivery terms on its product pages. This helps buyers compare options before they contact sales.</>,
                    },
                    {
                        title: "Generative Engine Optimization (GEO)",
                        text: <>Our generative engine optimization services focus on your brand&rsquo;s presence in AI answers.<br /><br />We review the sources that AI tools cite for questions in your field. We then look for gaps in your content and online presence.<br /><br />The work can include:{bullets(["Updating service and product pages", "Adding expert advice and original insights", "Finding relevant industry sites for outreach", "Checking business details across the web"])}<br />These steps can help AI search tools find and reference useful information about your business.</>,
                    },
                    {
                        title: "Technical SEO And Website Optimization",
                        text: <>Search systems need access to your content. A slow site or a poor page structure can make that harder.<br /><br />Our developers review:{bullets(["Site crawling and page indexing", "Duplicate URLs and canonical tags", "Structured data and internal links", "Page speed and mobile performance", "Access to key product and service details"])}<br />If a fix needs code changes, we can handle the work within the agreed scope or work with your developers.</>,
                    },
                    {
                        title: "Content Strategy And Optimization",
                        text: <>Useful content starts with what your customers need to know.<br /><br />We study search terms, review competing pages and find gaps in your content. Based on this research, we suggest which pages to update and which new topics to cover.<br /><br />Our work can include:{bullets(["Service page updates", "Product and category page improvements", "Buying guides and comparisons", "Answers to common buyer questions", "Internal links between related pages"])}<br />We focus on content that helps buyers make decisions and supports your wider SEO plan.</>,
                    },
                    {
                        title: "AI Visibility Tracking And Reporting",
                        text: <>We track a consistent set of buyer questions over time.<br /><br />Since AI answers can change between searches, we run repeat checks to spot trends. Your reports can cover brand mentions, cited pages, competitor visibility and AI referral traffic where we can identify it.<br /><br />We also review Google search data and available conversion reports. This helps you see what changed and what we suggest doing next.</>,
                    },
                ]}
            />
            <ProcessSection
                heading="How Our AI SEO Process Works"
                noBg
                steps={[
                    {
                        title: "Review Your Current Performance",
                        text: "We review your website, target markets and SEO results. We also check how your brand and competitors appear in relevant AI answers.",
                    },
                    {
                        title: "Build Your Action Plan",
                        text: "We rank potential changes by their value to your business and the effort they need. Together, we agree on the work, who will handle it and how we will track progress.",
                    },
                    {
                        title: "Implement The Improvements",
                        text: "Our team updates content and resolves agreed technical issues. If you have an in house SEO or development team, we can share clear requirements and work with them on the rollout.",
                    },
                    {
                        title: "Measure And Refine",
                        text: "We compare new results with the baseline. Based on what we find, we update the plan and share the next priorities with your team.",
                    },
                ]}
                buttonText="Request An Initial AI SEO Review"
                buttonLink="/contact#contact-section"
                paddingTop="20px"
            />
            <WhoWeWorkWith
                dark
                fullWidth
                gradient="linear-gradient(110deg, #0d0703 0%, #241107 45%, #6a3208 100%)"
                heading="AI SEO For Ecommerce And B2B Businesses"
                paragraph="Crescentic Digital brings ecommerce development experience to SEO. We understand how product catalogs, site structure and buying steps shape the way customers find and choose products."
                items={[
                    { title: "AI SEO for Shopify Stores", text: <>We review product pages, collections and internal links.<br />Our <Link href="/services/shopify-development-services">Shopify development</Link> experience helps us spot technical issues and improve how stores present product details.</> },
                    { title: "AI SEO for Magento and Adobe Commerce", text: <>Large catalogs can create duplicate URLs and indexing issues.<br />Our <Link href="/services/magento-development">Magento team</Link> can look into these problems, improve category pages and make technical changes across your store.</> },
                    { title: "AI SEO for B2B Companies", text: <>B2B buyers often research products before speaking with sales.<br />We help you build content around their needs, from technical specs to ordering steps. Our <Link href="/services/b2b-ecommerce-development">B2B ecommerce development</Link> work also gives us insight into how business buyers evaluate complex products.</> },
                ]}
            />
            <MetricsTable />

            <WhyChooseCards />






            <FaqSection
                heading="Frequently Asked Questions"
                icon="plus"
                faqs={[
                    {
                        question: "How is AI SEO different from traditional SEO?",
                        answer:
                            "Traditional SEO helps search engines find and rank your pages. AI SEO also looks at how your brand appears in AI answers. It adds research into buyer questions, brand mentions and the sources AI platforms cite.",
                    },
                    {
                        question: "How long do AI SEO services take to show results?",
                        answer:
                            "Timing depends on your site, competition and the work needed. We can set a baseline and start making changes during the initial phase. However, steady gains in visibility may take several months.",
                    },
                    {
                        question: "Can you guarantee a recommendation in ChatGPT?",
                        answer:
                            "No. AI platforms choose which sources to reference, and their answers can change. We can improve your site and track progress across relevant platforms.",
                    },
                    {
                        question: "How much do AI SEO services cost?",
                        answer:
                            "Cost depends on your site size, target markets, content needs and technical work. After reviewing your goals, we can suggest an audit, a defined project or ongoing support.",
                    },
                    {
                        question: "Can you work with our existing SEO team?",
                        answer:
                            "Yes. We can work with your SEO, content and development teams. Together, we agree on priorities, roles and reporting so the work fits your current process.",
                    },
                ]}
            />


            <CtaGradient
                centered
                heading="Request An AI SEO Review"
                paragraph={<>
                    Are customers finding your competitors when they ask AI for recommendations?
                    <br /><br />
                    Share your website and goals with Crescentic Digital. We can review your current visibility, discuss the gaps and suggest what to do next.
                </>}
                buttonText="Request An AI SEO Review"
                buttonLink="/contact#contact-section"
                gradient="linear-gradient(42.15deg, #FF7200 -25.58%, #000000 34.89%, #FF7200 152.76%, #000000 348.92%)"
            />
            <Contactsec />
        </>
    );
}
