export const metadata = {
  title: "Website development | Crescentic Digital",
  description: "flutter description for responsive devices",
  keywords: [
    "Flutter App Development",
    "Android App Development",
    "iOS App Development",
    "Cross-Platform Apps",
    "Mobile Development",
    "Crescentic Digital",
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
        heading="Custom Solutions. Maximum Performance"
        paragraph="We design user-friendly, safe and scalable websites that efficiently provide results and increase conversions."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-2-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our Custom Web Development Services"
        paragraph="Our end-to-end web development solutions are built to scale, secure by design, and crafted with a user-first approach delivered entirely by our in-house experts."
        imageSrc="/imgs/services/img-2-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/web-development/icon-1-1.png",
            title: "Full-stack capabilities",
            description:
              "We deliver seamless experiences with robust front-end interfaces and powerful back-end systems, all fully integrated for performance and reliability.",
          },
          {
            image: "/imgs/services/web-development/icon-1-2.png",
            title: "Agile development process",
            description:
              "Our agile methodology ensures rapid iterations, continuous feedback, and flexible project delivery tailored to your evolving needs.",
          },
          {
            image: "/imgs/services/web-development/icon-1-3.png",
            title: "Scalable web architectures",
            description:
              "We build scalable web solutions with enterprise-grade security to support your growth and protect your data from day one.",
          },
          {
            image: "/imgs/services/web-development/icon-1-4.png",
            title: "UX/UI-focused design approach",
            description:
              "Our design process prioritizes user experience, ensuring every interaction is intuitive, engaging, and aligned with your brand.",
          },
          {
            image: "/imgs/services/web-development/icon-1-5.png",
            title: "100% in-house team, no outsourcing",
            description:
              "From planning to deployment, our dedicated in-house team handles every detail ensuring quality, consistency, and accountability throughout.",
          },
          {
            image: "/imgs/services/web-development/icon-1-4.png",
            title: "Tailored development solutions",
            description:
              "We craft custom web solutions built specifically around your business needs, goals, and technical requirements.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Custom Web Development Process"
        sectionParagraph="A streamlined approach to ensure your website is expertly crafted, thoroughly tested, and fully supported."
        cards={[
          {
            number: "01",
            title: "Discovery Session",
            description:
              "We begin with a detailed consultation to understand your business goals, target audience, unique offerings, budget, and technical requirements. This helps us recommend the most effective development strategy.",
          },
          {
            number: "02",
            title: "Planning & Proposal",
            description:
              "Based on the discovery session, our team creates a tailored project roadmap including timelines, technology stack, and deliverables ensuring clarity before development begins.",
          },
          {
            number: "03",
            title: "Design & Prototyping",
            description:
              "Our UI/UX designers craft wireframes and high-fidelity mockups that align with your brand identity and user needs. You’ll have the chance to review and provide feedback at each stage.",
          },
          {
            number: "04",
            title: "Development",
            description:
              "We build your website using modern, scalable technologies covering both front-end and back-end development. Throughout the process, we keep you in the loop with regular updates.",
          },
          {
            number: "05",
            title: "Quality Assurance (QA)",
            description:
              " Before launch, our QA team rigorously tests the site for functionality, responsiveness, performance, and security. You’ll also review the site to confirm everything meets your expectations.",
          },
          {
            number: "06",
            title: "Launch & Ongoing Maintenance",
            description:
              "We provide the appropriate paperwork, information and training as soon as your site has been approved and operational.  To keep your website safe and effective, we still provide regular upgrades, speed optimisation and regular support.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Custom Web Development?"
        paragraph="We build high-performing eCommerce experiences that don’t just look great — they convert. Our expert team delivers scalable, optimized, and fully customized solutions across all major platforms."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-5.png",
            title:
              "Custom Design for Shopify, Magento, WooCommerce, and BigCommerce",
            description:
              "We don’t believe in one-size-fits-all. Our design team crafts tailored eCommerce interfaces on the world’s leading platforms—ensuring your store reflects your brand and enhances user engagement.",
          },
          {
            image: "/imgs/circle/circle-icon-6.png",
            title: "Integrated SEO + CRO Strategy",
            description:
              "Every site we build is optimized from the ground up. Our combined approach to Search Engine Optimization (SEO) and Conversion Rate Optimization (CRO) helps your store get found and drive more sale",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-7.png",
            title: "Dedicated Project Manager",
            description:
              "You’ll have a single point of contact from start to finish—ensuring clear communication, timely updates, and a smooth development process that aligns with your vision.",
          },
          {
            image: "/imgs/circle/circle-icon-8.png",
            title: "Proven Increase in Conversions & Traffic",
            description:
              "Our data-backed strategies and performance-optimized builds have consistently delivered measurable improvements in website traffic, engagement, and online revenue for our clients.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question:
              "What makes your custom web development different from using a template?",
            answer:
              "Template websites are quick—but they’re built for everyone, not for you. Our custom development starts with your brand, your users, and your business goals. We design everything from scratch, so your site doesn’t just look good—it works better, loads faster, and gives you full control over features and performance.",
          },
          {
            question: "Will I be involved in the process?",
            answer:
              "Yes. You’ll be involved from day one. Our custom web development agency collaborate with you during each phase—strategy, design, and development. You'll review mockups, approve designs, and test features before launch. We believe in building with you, not just for you.",
          },
          {
            question:
              "How long does a custom web development project take from start to finish?",
            answer:
              "Most projects take 6 to 12 weeks, depending on your needs. We begin with a discovery phase. From there, we move through planning, design, development, testing, and launch—always keeping you in the loop. Complex features like APIs, e-commerce, or integrations can extend the timeline slightly.",
          },
          {
            question: "What happens after my custom site is live?",
            answer:
              "Our custom web app development services don’t disappear after launch. We offer post-launch support to monitor performance, fix bugs, update plugins, and keep your site secure. Need new features later? We can handle that, too. Our goal is to build long-term relationships—not just websites.",
          },
          {
            question:
              "Can you integrate third-party tools or software into the website?",
            answer:
              "Absolutely. Our custom web development company can connect your site with CRM tools, email platforms, payment gateways, booking systems, or anything else your business runs on.From custom APIs to plugins and third-party apps, we make sure everything works smoothly together and matches your workflow.",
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
