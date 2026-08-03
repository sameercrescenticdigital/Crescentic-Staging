// "use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const BlogGridSection = () => {
  const blogs = [
    {
      title: "Will AI Replace SEO Content Writers in the Future?",
      img: "/imgs/blog/card-img0.png",
      link: "/blog/will-ai-replace-seo-content-writers-in-the-future",
    },
    {
      title: "The Role of Staff Augmentation in Driving Business Growth",
      img: "/imgs/blog/card-img1.png",
      link: "/blog/the-role-of-staff-augmentation-in-driving-growth",
    },
    {
      title: "Staying Ahead: Magento eCommerce Trends to Watch in 2024",
      img: "/imgs/blog/card-img2.png",
      link: "/blog/magento-ecommerce-trends-to-watch-in-2024",
    },
    {
      title: "Why Monthly Website Maintenance with Crescentic is Essential",
      img: "/imgs/blog/card-img3.png",
      link: "/blog/why-monthly-website-maintenance-with-crescentic-is-essential",
    },
    {
      title: "Building a WordPress Website Using AI: A Step-by-Step Guide",
      img: "/imgs/blog/card-img4.png",
      link: "/blog/building-a-wordPress-website-using-ai-a-step-by-step-guide",
    },
    {
      title: "Is an eCommerce Website Necessary for Selling Your Products?",
      img: "/imgs/blog/card-img5.png",
      link: "/blog/is-an-eCommerce-website-necessary-for-selling-your-products",
    },
    {
      title: "Boosting Sales with Podcasting: A Smart Business Growth Tool",
      img: "/imgs/blog/card-img6.png",
      link: "/blog/boosting-sales-with-podcasts-a-growth-strategy-for-businesses",
    },
    {
      title: "The Impact of Digital Marketing on eCommerce Business",
      img: "/imgs/blog/card-img7.png",
      link: "/blog/the-impact-of-digital-marketing-on-eCommerce-business",
    },
    {
      title: "Why Is Social Media Good for Customer Retention and Loyalty?",
      img: "/imgs/blog/card-img8.png",
      link: "/blog/why-is-social-media-good-for-customer-retention-and-loyalty",
    },
    {
      title:
        "Why White Label Services Might Be the Best Investment for Your Business",
      img: "/imgs/blog/card-img9.png",
      link: "/blog/why-white-label-services-might-be-the-best-investment-for-your-business",
    },
    {
      title: "Magento Security Patches eCommerce Owners Should Implement",
      img: "/imgs/blog/card-img10.png",
      link: "/blog/magento-security-patches-eCommerce-owners-should-implement",
    },
    {
      title: "How do you permit maintenance mode on your website?",
      img: "/imgs/blog/card-img11.png",
      link: "/blog/how-do-you-permit-maintenance-mode-on-your-shopify-website",
    },
    {
      title: "How to Change Font on Squarespace & Add Custom Font?",
      img: "/imgs/blog/card-img12.png",
      link: "/blog/how-to-change-font-on-squarespace-&-add-custom-font",
    },
    {
      title: "Sustainable and Eco-Friendly UI UX Design Practices",
      img: "/imgs/blog/card-img13.png",
      link: "/blog/sustainable-and-eco-friendly-ui-ux-design-practices",
    },
    {
      title: "Are Figma Prototypes the Ultimate Presentation Tool?",
      img: "/imgs/blog/card-img14.png",
      link: "/blog/are-figma-prototypes-the-ultimate-presentation-tool",
    },
    {
      title: "How UI/UX Design Best Practices Build Trust with Your Audience",
      img: "/imgs/blog/card-img15.png",
      link: "/blog/how-can-ui-ux-design-best-practices-help-build-trust",
    },
    {
      title: "The What, Why, & How of SEO vs SEM for Your Brand",
      img: "/imgs/blog/card-img16.png",
      link: "/blog/the-what-why-&-how-of-seo-vs-sem-for-your-brand",
    },
    {
      title: "How to Run a Social Media Campaign for Maximum Results",
      img: "/imgs/blog/card-img17.png",
      link: "/blog/how-to-run-a-social-media-campaign-for-maximum-results",
    },
    {
      title: "Meet Gemini AI! Discover What’s New & Better Than Before",
      img: "/imgs/blog/card-img18.png",
      link: "/blog/meet-gemini-ai-discover-whats-new-&-better-than-before",
    },
    {
      title: "Best Platforms & Approaches to Boost B2B Lead Generation",
      img: "/imgs/blog/card-img19.png",
      link: "/blog/best-platforms-&-approaches-to-boost-b2b-lead-generation",
    },
    {
      title: "How to Build a Strong eCommerce Platform for Business Growth",
      img: "/imgs/blog/card-img20.png",
      link: "/blog/how-to-build-a-strong-eCommerce-platform-for-business-growth",
    },
    {
      title: " How to Build an Inclusive Website Easily",
      img: "/imgs/blog/card-img21.png",
      link: "/blog/how-to-build-an-inclusive-website-easily",
    },
    {
      title: "Best Approches To Increase Website Traffic And Visibility",
      img: "/imgs/blog/card-img22.png",
      link: "/blog/best-approaches-to-increase-website-traffic-and-visibility",
    },
    {
      title: "Powerful Green Marketing Solutions For A Greener Future",
      img: "/imgs/blog/card-img23.png",
      link: "/blog/powerful-green-marketing-solutions-for-a-greener-future",
    },
    {
      title: "How Generative AI Is Opitmizing Web And App Development",
      img: "/imgs/blog/card-img24.png",
      link: "/blog/how-generative-ai-is-optimizing-web-and-app-development",
    },
    {
      title: "Creating Scalable Mobile Apps With AI App Development",
      img: "/imgs/blog/card-img25.png",
      link: "/blog/creating-scalable-mobile-apps-with-ai-app-development",
    },
    {
      title: "From NLP To Smart UX How AI & ML Boots User Engagement",
      img: "/imgs/blog/card-img26.png",
      link: "/blog/from-nlp-to-smart-ux-how-ai-and-ml-boost-user-engagement",
    },
    {
      title: "Creating The Future Of User Interface With The Best Tools",
      img: "/imgs/blog/card-img27.png",
      link: "/blog/creating-the-future-of-user-interface-with-the-best-tools",
    },
    {
      title: "Optimizing Industry Specifice User Experience Design With AI",
      img: "/imgs/blog/card-img28.png",
      link: "/blog/optimizing-industry-specific-user-experience-design-with-ai",
    },
    {
      title: "Boost Conversions with CRO and Digital Marketing Stategies",
      img: "/imgs/blog/card-img29.png",
      link: "/blog/boost-conversions-with-cro-and-digital-marketing-strategies",
    },
    {
      title: "Magento 2 Adobe Commerce MCP & AI Agents: Changing the Game",
      img: "/imgs/blog/card-img30.png",
      link: "/blog/magento-2-adobe-commerce-mcp-ai-agents-changing-the-game",
    },
    {
      title: "Designing for Dignity Why UX Design Demands Respect and Agency",
      img: "/imgs/blog/card-img32.png",
      link: "/blog/designing-for-dignity-why-ux-design-demands-respect-and-agency",
    },
    {
      title: "From Code to Intelligence AI Impact on Laravel Development",
      img: "/imgs/blog/card-img31.png",
      link: "/blog/from-code-to-intelligence-ai-impact-on-laravel-development",
    },
    {
      title: "Why AI Beats SEO and PPC Strategies for Smarter Growth",
      img: "/imgs/blog/card-img33.png",
      link: "/blog/why-ai-beats-seo-and-ppc-strategies-for-smarter-growth",
    },
    {
      title: "How a Modern WordPress Website Boosts Your Business Success",
      img: "/imgs/blog/card-img34.png",
      link: "/blog/how-a-modern-wordpress-website-boosts-your-business-success",
    },
    {
      title: "Stop Losing Hours Let AI Agents Take Over Your Workflow",
      img: "/imgs/blog/card-img35.png",
      link: "/blog/stop-losing-hours-let-ai-agents-take-over-your-workflow",
    },
    {
      title: "AI in Supply Chain Management: The Key to Business Efficiency",
      img: "/imgs/blog/card-img36.png",
      link: "/blog/ai-in-supply-chain-management-the-key-to-business-efficiency",
    },
    {
      title: "5 Local SEO Mistakes That Are Hurting Your Business Growth",
      img: "/imgs/blog/card-img37.png",
      link: "/blog/5-local-seo-mistakes-that-are-hurting-your-business-growth",
    },
    {
      title: "Search Engine Marketing: A Complete Guide for Businesses",
      img: "/imgs/blog/card-img38.png",
      link: "/blog/search-engine-marketing-a-complete-guide-for-businesses",
    },
    {
      title: "5 Social Media Management Tools Every Brand Needs to Grow",
      img: "/imgs/blog/card-img39.png",
      link: "/blog/5-social-media-management-tools-every-brand-needs-to-grow",
    },
    {
      title: "8 Best Conversion Rate Optimization Tools Driving Results",
      img: "/imgs/blog/card-img40.png",
      link: "/blog/8-best-conversion-rate-optimization-tools-driving-results",
    },
    // {
    //   title: "Wix vs WordPress: Key Differences Every Business Should Know",
    //   img: "/imgs/blog/image_360.png",
    //   link: "/blog/wix-vs-wordpress-key-differences-every-business-should-know",
    // },
    {
      title: "Squarespace Website Design: Creative Layout Ideas and Tips",
      img: "/imgs/blog/card-img42.png",
      link: "/blog/squarespace-website-design-creative-layout-ideas-and-tips",
    },
    {
      title: "Why Brands Are Adopting Modern B2B eCommerce Solutions",
      img: "/imgs/blog/card-img43.png",
      link: "/blog/why-brands-choose-modern-b2b-ecommerce-solutions-in-2025",
    },
    {
      title: "Top Reasons to Choose a Hybrid B2B & B2C eCommerce Platform",
      img: "/imgs/blog/card-img44.png",
      link: "/blog/top-reasons-to-choose-a-hybrid-b2b-and-b2c-ecommerce-platform",
    },
    {
      title: "React Native Development: Key Mistakes Every Dev Must Avoid",
      img: "/imgs/blog/card-img45.png",
      link: "/blog/react-native-development-key-mistakes-every-dev-must-avoid",
    },
    {
      title: "Top 5 UI Design Tools Every Designer Must Explore To Succeed",
      img: "/imgs/blog/card-img46.png",
      link: "/blog/top-5-ui-design-tools-every-designer-should-try-in-2025",
    },

    {
      title: "UX Design Process: 7 Steps Every Designer Should Master",
      img: "/imgs/blog/card-img47.png",
      link: "/blog/ux-design-process-7-steps-every-designer-should-master",
    },
    {
      title: "From Prompt to Platform: Transforming Ideas Into AI Solutions",
      img: "/imgs/blog/card-img48.png",
      link: "/blog/from-prompt-to-platform-transforming-ideas-into-ai-solutions",
    },
    {
      title: "Programmatic Campaign Tips to Win Big This Holiday Season",
      img: "/imgs/blog/card-img49.png",
      link: "/blog/programmatic-campaign-tips-to-win-big-this-holiday-season",
    },
    {
      title: "How to Leverage the Holiday Period in Marketing Campaigns",
      img: "/imgs/blog/card-img50.png",
      link: "/blog/how-to-leverage-the-holiday-period-in-marketing-campaigns",
    },
    {
      title: "3 Proven Graphic Designing Hacks for Black Friday Campaigns",
      img: "/imgs/blog/card-img51.png",
      link: "/blog/3-proven-graphic-designing-hacks-for-black-friday-campaigns",
    },
    {
      title: "Email Marketing Tips to Power Up Your Black Friday Campaign",
      img: "/imgs/blog/card-img52.png",
      link: "/blog/email-marketing-tips-to-power-up-your-black-friday-campaign",
    },
    {
      title: "Holiday Season Campaign Tips to Prepare Your Shopify Store",
      img: "/imgs/blog/card-img53.png",
      link: "/blog/holiday-season-campaign-tips-to-prepare-your-shopify-store",
    },
    {
      title: "Black Friday Campaign Success With Magento Custom Development",
      img: "/imgs/blog/card-img54.png",
      link: "/blog/black-friday-campaign-success-with-magento-custom-development",
    },
    {
      title: "How AI in Marketing Transforms Holiday Season Campaigns",
      img: "/imgs/blog/card-img55.png",
      link: "/blog/how-ai-in-marketing-transforms-holiday-season-campaigns",
    },
    {
      title: "How AI in Supply Chain Powers Your Black Friday Campaign",
      img: "/imgs/blog/card-img56.png",
      link: "/blog/how-ai-in-supply-chain-powers-your-black-friday-campaign",
    },
    {
      title: "How Ongoing Website Maintenance Helps You Stay Competitive",
      img: "/imgs/blog/card-img57.png",
      link: "/blog/how-ongoing-website-maintenance-helps-you-stay-competitive",
    },
    {
      title: "Why Business Need a React Native App Development Company",
      img: "/imgs/blog/card-img58.png",
      link: "/blog/why-businesses-need-a-react-native-app-development-company",
    },
    {
      title: "Wireframing and Prototyping Secrets Every UX Designer Needs",
      img: "/imgs/blog/card-img59.png",
      link: "/blog/wireframing-and-prototyping-secrets-every-ux-designer-needs",
    },
    {
      title: "Low Fidelity vs High Fidelity: Complete Guide To Prototyping",
      img: "/imgs/blog/card-img60.png",
      link: "/blog/low-fidelity-vs-high-fidelity-complete-guide-to-prototyping",
    },
    {
      title: "Future of SEO: How Generative Search Redefines Visibility",
      img: "/imgs/blog/card-img61.png",
      link: "/blog/future-of-seo-how-generative-search-redefines-visibility",
    },
    {
      title: "AI in email marketing: The Secret to Higher Conversions",
      img: "/imgs/blog/card-img62.png",
      link: "/blog/ai-in-email-marketing-the-secret-to-higher-conversions",
    },
    {
      title: "How AI consulting Transforms Business Strategy and Growth",
      img: "/imgs/blog/card-img63.png",
      link: "/blog/how-ai-consutling-transforms-business-strategy-and-growth",
    },
    {
      title: "Payment gateway Setup for Shopify: A Step-by-Step Guide",
      img: "/imgs/blog/card-img64.png",
      link: "/blog/payment-gateway-setup-for-shopify-a-step-by-step-guide",
    },

    {
      title: "The Power of eCommerce Web Development for Modern Retailers",
      img: "/imgs/blog/card-img65.png",
      link: "/blog/the-power-of-ecommerce-web-development-for-modern-retailers",
    },
    {
      title: "Why Machine Learning Development is Essential for Businesses",
      img: "/imgs/blog/card-img66.png",
      link: "/blog/why-machine-learning-development-is-essential-for-businesses",
    },
    {
      title: "Boosting Conversion with Magento Payment Gateway Integration",
      img: "/imgs/blog/card-img67.png",
      link: "/blog/boosting-conversion-with-magento-payment-gateway-integration",
    },
    {
      title: "Driving Customer Engagement with Shopify Integration Features",
      img: "/imgs/blog/card-img68.png",
      link: "/blog/driving-customer-engagement-with-shopify-integration-features",
    },
    {
      title: "Accelerating Digital Growth Through Shopify Development",
      img: "/imgs/blog/card-img69.png",
      link: "/blog/accelerating-digital-growth-through-shopify-development",
    },
    {
      title: "The Role of AI Video Analysis in Enhancing Marketing Strategies",
      img: "/imgs/blog/card-img70.png",
      link: "/blog/the-role-of-ai-video-analysis-in-enhancing-marketing-strategies",
    },
    {
      title: "Top 6 AI Marketing Tools Every Marketer Should Know in 2026",
      img: "/imgs/blog/card-img71.png",
      link: "/blog/top-6-ai-marketing-tools-every-marketer-should-know-in-2026",
    },
    {
      title: "AI in Retail How Smart Insights Are Shaping Shopping Behavior",
      img: "/imgs/blog/card-img72.png",
      link: "/blog/ai-in-retail-how-smart-insights-are-shaping-shopping-behavior",
    },
    {
      title: "Silent Revolution: WordPress Performance Optimization Secrets",
      img: "/imgs/blog/card-img73.png",
      link: "/blog/silent-revolution-wordpress-performance-optimization-secrets",
    },
    {
      title: "AI Innovation Beyond Code: A Study in Emotion and Insight",
      img: "/imgs/blog/card-img75.png",
      link: "/blog/ai-innovation-beyond-code-a-study-in-emotion-and-insight",
    },
    {
      title: "Building Intelligent Virtual Assistants with AI Technology",
      img: "/imgs/blog/card-img74.png",
      link: "/blog/building-intelligent-virtual-assistants-with-ai-technology",
    },
    {
      title: "Adaptive WordPress Design: Building for Every Screen And Mind",
      img: "/imgs/blog/card-img76.png",
      link: "/blog/adaptive-wordpress-design-building-for-every-screen-and-mind",
    },
    {
      title: "The Hidden Drawbacks Behind Minimalist Web Design Trends",
      img: "/imgs/blog/card-img77.png",
      link: "/blog/the-hidden-drawbacks-behind-minimalist-web-design-trends",
    },
    {
      title: "The Silent Shift: Why Context Now Beats Keywords in Modern SEO",
      img: "/imgs/blog/card-img78.png",
      link: "/blog/the-silent-shift-why-context-now-beats-keywords-in-modern-seo",
    },
    {
      title: "Beyond Keywords: How Human Intent Is Redefining SEO Strategy",
      img: "/imgs/blog/card-img79.png",
      link: "/blog/beyond-keywords-how-human-intent-is-redefining-seo-strategy",
    },
    {
      title: "How Storytelling Is Bringing New Life to Email Marketing",
      img: "/imgs/blog/card-img80.png",
      link: "/blog/how-storytelling-is-bringing-new-life-to-email-marketing",
    },
    {
      title: "Next-Gen UI UX Tools Transforming Creative Design Workflows",
      img: "/imgs/blog/card-img81.png",
      link: "/blog/next-gen-ui-ux-tools-transforming-creative-design-workflows",
    },
    {
      title: "From Data to Decisions: Machine Learning for Business Strategy",
      img: "/imgs/blog/card-img82.png",
      link: "/blog/from-data-to-decisions-machine-learning-for-business-strategy",
    },
    {
      title: "AI Engineers: Strategies for Deploying Scalable AI Systems",
      img: "/imgs/blog/card-img83.png",
      link: "/blog/ai-engineers-strategies-for-deploying-scalable-ai-systems",
    },
    {
      title: "Chatbots vs Conversational AI: Finding the Best for Growth",
      img: "/imgs/blog/card-img84.png",
      link: "/blog/chatbots-vs-conversational-ai-finding-the-best-for-growth",
    },
    {
      title: "How Visual Search is Transforming the Future of Online Shopping",
      img: "/imgs/blog/card-img85.png",
      link: "/blog/how-visual-search-is-transforming-the-future-of-online-shopping",
    },
    {
      title: "How Online Businesses Create Loyal Customers Without Discounts",
      img: "/imgs/blog/card-img86.png",
      link: "/blog/how-online-businesses-create-loyal-customers-without-discounts",
    },
    {
      title: "Shopify vs eBay: Why Ownership Drives Real Business Growth",
      img: "/imgs/blog/card-img87.png",
      link: "/blog/shopify-vs-eBay-why-ownership-drives-real-business-growth",
    },
    {
      title: "Why AWS Certification in GenAI Pro Matters for Developers",
      img: "/imgs/blog/card-img89.png",
      link: "/blog/why-aws-certification-in-genAI-pro-matters-for-developers",
    },
    {
      title: "Pomelli by Google Labs Powerful AI Marketing Tool from Google",
      img: "/imgs/blog/card-91.png",
      link: "/blog/pomelli-by-google-labs-powerful-ai-marketing-tool-from-google",
    },
    {
      title: "Aardvark OpenAI Agent Built to Advance Security Research",
      img: "/imgs/blog/card-92.png",
      link: "/blog/aardvark-openai-agent-built-to-advance-security-research",
    },
    {
      title: "6 Best AI SEO Tools for Tracking Search Ranking Gains in 2026",
      img: "/imgs/blog/card-93.png",
      link: "/blog/6-best-ai-seo-tools-for-tracking-search-ranking-gains-in-2026",
    },
    {
      title: "Key Stats on IT Outsourcing and How to Hire Expert Partners",
      img: "/imgs/blog/card-94.png",
      link: "/blog/key-stats-on-it-outsourcing-and-how-to-hire-expert-partners",
    },
    {
      title: "Why Animation Captivates Audiences in Influencer Campaigns!",
      img: "/imgs/blog/card-95.png",
      link: "/blog/why-animation-captivates-audiences-in-influencer-campaigns",
    },
    {
      title: "Top Project Management Apps and Tools Teams Will Love in 2026",
      img: "/imgs/blog/card-96.png",
      link: "/blog/top-project-management-apps-and-tools-teams-will-love-in-2026",
    },
    {
      title: "Unlock Hidden Profit: 3-Step Post Purchase Email Audit Strategy",
      img: "/imgs/blog/card-97.png",
      link: "/blog/unlock-hidden-profit-3-step-post-purchase-email-audit-strategy",
    },
    {
      title: "SMS Marketing Plan: Turn Buyers into Loyal Customers in 90 Days",
      img: "/imgs/blog/card-98.png",
      link: "/blog/sms-marketing-plan-turn-buyers-into-loyal-customers-in-90-days",
    },
    {
      title: "Level Up Your Loyalty Program: VIP Tiers Beyond Discounts",
      img: "/imgs/blog/card-99.png",
      link: "/blog/level-up-your-loyalty-program-vip-tiers-beyond-discounts",
    },
    {
      title: "Product Page SEO: Boost Rankings with AI Copy Optimization",
      img: "/imgs/blog/card-100.png",
      link: "/blog/product-page-seo-boost-rankings-with-ai-copy-optimization",
    },
    {
      title: "Affiliate Marketing Strategy: Boost ROI with Micro-Influencers",
      img: "/imgs/blog/card-101.png",
      link: "/blog/affiliate-marketing-strategy-boost-roi-with-micro-influencers",
    },
    {
      title: "Email Deliverability Secrets to Boost Ecommerce Inboxing!",
      img: "/imgs/blog/card-102.png",
      link: "/blog/email-deliverability-secrets-to-boost-ecommerce-inboxing",
    },
    {
      title: "High-Impact Ecommerce Return Policy Turning Returns to Sales!",
      img: "/imgs/blog/card-103.png",
      link: "/blog/high-impact-ecommerce-return-policy-turning-returns-to-sales!",
    },
    {
      title:
        " Conversion Copywriting: Fixing Checkout Microcopy to Boost Sales",
      img: "/imgs/blog/card-104.png",
      link: "/blog/conversion-copywriting-fixing-checkout-microcopy-to-boost-sales",
    },
    {
      title: " Handle Web Development Projects Facing High Traffic Loads",
      img: "/imgs/blog/card-105.png",
      link: "/blog/handle-web-development-projects-facing-high-traffic-loads",
    },
    {
      title: " Ecommerce growth secrets the top brands use now",
      img: "/imgs/blog/card-106.png",
      link: "/blog/ecommerce-growth-secrets-the-top-brands-use-now",
    },
    {
      title: " How Smart Automation Saves Hours Of Manual Work",
      img: "/imgs/blog/card-107.png",
      link: "/blog/how-smart-automation-saves-hours-of-manual-work",
    },
    {
      title: " How Protected Web Apps Build Strong User Trust",
      img: "/imgs/blog/card-108.png",
      link: "/blog/how-protected-web-apps-build-strong-user-trust",
    },
    {
      title: "Secure ecommerce Sites Against Modern Online Data Threats",
      img: "/imgs/blog/card-109.png",
      link: "/blog/secure-ecommerce-sites-against-modern-online-data-threats",
    },
    {
      title:
        "Website Speed Optimization Techniques: Build Fast, High-Performance Sites",
      img: "/imgs/blog/card-110.png",
      link: "/blog/website-speed-optimization-techniques-building-fast-&-high-performance-websites",
    },
    {
      title:
        "Unlocking the Future: How AI and Machine Learning Are Changing Industries in Ways You Can't Imagine",
      img: "/imgs/blog/card-111.png",
      link: "/blog/unlocking-the-future-how-ai-and-machine-learning-are-revolutionizing-industries-beyond-imagination",
    },
    {
      title:
        "How to Increase E-Commerce Sales with AI Chatbots and Website Optimization",
      img: "/imgs/blog/card-112.png",
      link: "/blog/how-to-increase-e-commerce-sales-with-website-optimization-and-ai-chatbots",
    },
    {
      title:
        "5 Secrets to Successful Shopify Development That Unlock Your E-Commerce Potential",
      img: "/imgs/blog/card-113.png",
      link: "/blog/5-secrets-to-successful-shopify-development-that-unlock-your-e-commerce-potential",
    },
    {
      title:
        " Why Every E-commerce Needs a Professional business Website in 2026",
      img: "/imgs/blog/card-114.png",
      link: "/blog/unlock-shopify-development-sales-boosting-secrets",
    },
    {
      title: "Why Choose Magento for Your E-commerce Store?",
      img: "/imgs/blog/card-115.png",
      link: "/blog/why-choose-magento-for-your-e-commerce-store",
    },
    {
      title: " AI for Businesses: What It Is and Why It Matters Today",
      img: "/imgs/blog/card-116.png",
      link: "/blog/ai-for-businesses-importance-benefits-use-cases-&-its-future",
    },
    {
      title:
        "Building End-to-End Intelligent Workflows with AI Automation Systems",
      img: "/imgs/blog/card-117.png",
      link: "/blog/building-end-to-end-intelligent-workflows-with-ai-automation-systems",
    },
    {
      title: "The Rise of Agentic AI: Beyond Chatbots",
      img: "/imgs/blog/card-118.png",
      link: "/blog/the-rise-of-agentic-ai-beyond-chatbots",
    },
    {
      title: "AI Ethics: Who Is Responsible for Machine Bias?",
      img: "/imgs/blog/card-119.png",
      link: "/blog/ai-ethics-who-is-responsible-for-machine-bias",
    },
    {
      title: "How AI Models Work: From Data to Decision-Making",
      img: "/imgs/blog/card-120.png",
      link: "/blog/how-ai-models-work-from-data-to-decision-making",
    },
    {
      title: "The Power of Edge AI: Fast Intelligence Without Internet",
      img: "/imgs/blog/card-121.png",
      link: "/blog/the-power-of-edge-ai-fast-intelligence-without-internet",
    },
    {
      title: "Algorithmic Consumption: Smart AI Is Buying Your Groceries",
      img: "/imgs/blog/card-122.png",
      link: "/blog/algorithmic-consumption-smart-ai-is-buying-your-groceries",
    },
    {
      title:
        " Vector Databases and Embeddings: Powering Modern AI Search Systems",
      img: "/imgs/blog/card-123.png",
      link: "/blog/vector-databases-and-embeddings-powering-modern-ai-search-systems",
    },
    {
      title: "The Rise Of Multimodal AI: Seeing And Hearing",
      img: "/imgs/blog/card-124.png",
      link: "/blog/the-rise-of-multimodal-ai-seeing-and-hearing",
    },
    {
      title: "The Essential Guide To Implementing AI Cybersecurity Strategies",
      img: "/imgs/blog/card-125.png",
      link: "/blog/the-essential-guide-to-implementing-ai-cybersecurity-strategies",
    },
    {
      title: "Improve Website Authority With Technical SEO Strategies",
      img: "/imgs/blog/card-126.png",
      link: "/blog/improve-website-authority-with-technical-seo-strategies",
    },
    {
      title:
        "Web Security Best Practices: Protecting Modern Websites from Cyber Threats",
      img: "/imgs/blog/card-127.png",
      link: "/blog/web-security-best-practices-protecting-modern-websites-from-cyber-threats",
    },
    {
      title: "Modern Frontend Frameworks: React vs Vue vs Angular",
      img: "/imgs/blog/card-128.png",
      link: "/blog/modern-frontend-frameworks-react-vs-vue-vs-angular",
    },
    {
      title: "API Gateway Architecture for Modern Web Applications",
      img: "/imgs/blog/card-129.png",
      link: "/blog/api-gateway-architecture-for-modern-web-applications",
    },
    {
      title:
        "Frontend Architecture: Folder Structure, Patterns, and Best Practices for Scalable Web Applications",
      img: "/imgs/blog/card-130.png",
      link: "/blog/frontend-architecture-folder-structure-patterns-and-best-practices-for-scalable-web-applications",
    },
    {
      title: "Web Performance Engineering: Beyond Core Web Vitals Optimization",
      img: "/imgs/blog/card-131.png",
      link: "/blog/web-performance-engineering-beyond-core-web-vitals-optimization",
    },
    {
      title:
        "Authentication Systems in Modern Web Apps: JWT, OAuth, Session Management",
      img: "/imgs/blog/card-133.png",
      link: "/blog/authentication-systems-in-modern-web-apps-JWT-oauth-session-management",
    },
    {
      title:
        "Building Multi-Tenant SaaS Applications: Architecture and Scalability",
      img: "/imgs/blog/card-134.png",
      link: "/blog/building-multi-tenant-saas-applications-architecture-and-scalability",
    },
    {
      title:
        "The Benefits of Responsive Web Design for User Experience and SEO",
      img: "/imgs/blog/card-135.jpg",
      link: "/blog/the-benefits-of-responsive-web-design-for-user-experience-and-seo",
    },
    {
      title:
        "Interactive Web Animation Increases User Engagement and Retention",
      img: "/imgs/blog/card-136.jpg",
      link: "/blog/interactive-web-animation-increases-user-engagement-and-retention",
    },
    {
      title: "Mobile First Development Improves global search rankings",
      img: "/imgs/blog/card-137.jpg",
      link: "/blog/mobile-first-development-improves-global-search-rankings",
    },
    {
      title:
        "Why Businesses Should Use Custom Web Development Instead of Website Templates",
      img: "/imgs/blog/card-138.png",
      link: "/blog/why-businesses-should-use-custom-web-development-instead-of-website-templates",
    },
    {
      title: "Important Web Security Protocols To Safeguard User Information",
      img: "/imgs/blog/card-139.png",
      link: "/blog/important-web-security-protocols-to-safeguard-user-information",
    },
    {
      title: "Database Optimization Techniques for High-Traffic Web Applications",
      img: "/imgs/blog/card-140.png",
      link: "/blog/database-optimization-techniques-for-high-traffic-web-applications",
    },
     {
      title: "Design Systems in Modern UI/UX: Building Scalable Visual Consistency",
      img: "/imgs/blog/card-141.png",
      link: "/blog/design-systems-in-modern-uiux-building-scalable-visual-consistency",
    },
    {
      title: "Typography and Digital Design: Readability Hierarchy and User Experience",
      img: "/imgs/blog/card-142.png",
      link: "/blog/typography-and-digital-design-readability-hierarchy-and-user-experience",
    },
    {
      title: "UI/UX Design Principles For High-Converting Digital Products",
      img: "/imgs/blog/card-143.png",
      link: "/blog/uiux-design-principles-for-high-converting-digital-products",
    },
    {
      title: "Responsive Design,ui/ux ,Grid Systems,Breakpoints,Typography, Performance Optimization",
      img: "/imgs/blog/card-144.png",
      link: "/blog/responsive-design-systems-creating-consistent-experiences-across-devices",
    },
    {
      title: "Designing for cognitive load: simplifying complex user interfaces",
      img: "/imgs/blog/card-145.png",
      link: "/blog/designing-for-cognitive-load-simplifying-complex-user-interfaces",
    },
    {
      title: "Data visualization design: Presenting complex information clearly",
      img: "/imgs/blog/card-146.png",
      link: "/blog/data-visualization-design-presenting-complex-information-clearly",
    },
    {
      title: "Interaction Design Principles for Modern Web and Mobile Interfaces",
      img: "/imgs/blog/card-147.png",
      link: "/blog/interaction-design-principles-for-modern-web-and-mobile-interfaces",
    },
    {
      title: "Ecommerce Technical SEO: Improving Crawlability and Indexation",
      img: "/imgs/blog/card-148.png",
      link: "/blog/ecommerce-technical-seo-improving-crawlability-and-indexation",
    },
    {
      title: "Conversion Rate Optimization (CRO): Data-Driven Strategies for Higher Conversions",
      img: "/imgs/blog/card-149.png",
      link: "/blog/conversion-rate-optimization-cro-data-driven-strategies-for-higher-conversions",
    },
    {
      title: " Data Driven Content Marketing: Using Analytics to Guide Content Strategy",
      img: "/imgs/blog/card-150.png",
      link: "/blog/data-driven-content-marketing-using-analytics-to-guide-content-strategy",
    },
    {
      title: " Project Management Software: Choosing the Right Tool for Agile Development",
      img: "/imgs/blog/card-151.png",
      link: "/blog/project-management-software-choosing-the-right-tool-for-agile-development",
    },
    {
      title: " Website Analytics Tools: Measuring User Behavior and Performance",
      img: "/imgs/blog/card-152.png",
      link: "/blog/website-analytics-tools-measuring-user-behavior-and-performance",
    },
    {
      title: "Build Scalable Applications Using Cloud Based Software",
      img: "/imgs/blog/card-153.png",
      link: "/blog/build-scalable-applications-using-cloud-based-software",
    },
    {
      title:"What Are Low Code and No Code Platforms and How It Accelerates Digital Transformation",
      img: "/imgs/blog/card-154.png",
      link: "/blog/what-are-low-code-and-no-code-platforms-and-how-it-accelerates-digital-transformation",
    },
    //  {
    //   title:
    //     "Building High Performance Websites Using Modern React Frameworks",
    //   img: "/imgs/blog/card-126.png",
    //   link: "/blog/building-high-performance-websites-using-modern-react-frameworks",
    // },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-8">
          {[...blogs].reverse().map((item, idx) => (
            <Link
              href={item.link}
              key={idx}
              className="block group transition-transform duration-300 hover:scale-[1.02]"
            >
              <div
                className="rounded-lg overflow-hidden shadow-md"
                data-aos="flip-up"
              >
                <Image
                  src={item.img}
                  width={394}
                  height={494}
                  alt="Blog Image"
                  className="w-full h object-cover"
                />
                <div className="p-5">
                  <h4 className="text-white text-2xl font-semibold mb-2 text-center">
                    {item.title}
                  </h4>
                  <p className="text-gray-300 text-lg text-center mb-4">
                    {item.excerpt}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGridSection;
