import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/web-portal-development" },
  title: "Build Smart with Our Web Portal Development Services",
  description:
    "Build smarter with Crescentic Digital. We deliver scalable web portal development for B2B, B2C, eLearning, healthcare, ecommerce and ongoing portal maintenance.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/web-portal-development",
  },
  keywords: [
    "Portal development Services",
    "web portal development",
    "web portal development services",
    "custom web portal development",
    "b2b and b2c portal development",
    "healthcare portal",
    "enterprise portal",
    "elearning portal",
    "recruitment portals",
    "ecommerce portals",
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

export default function WebPortalDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Build Smart with Our Web Portal Development Services"
        paragraph="Achieve growth with our web portal development services that turn complexity into powerful, scalable and future-ready platforms."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-6-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Portal Development Services"
        paragraph="Our portal development services deliver simple, standout portals that streamline processes, boost client interactions and ensure secure, efficient digital solutions."
        imageSrc="/imgs/services/img-6-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/web-portal/icon-1-1.png",
            title: " Custom Web Portal Development",
            description:
              "Generic platforms fall short. Our custom web portal development strategies are built around your workflows, user needs and business goals to deliver flexible, scalable and fully personalized digital experiences.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-2.png",
            title: "B2B and B2C Portal Development",
            description:
              "Drive business forward with powerful B2B and B2C portal development solutions that ensure seamless communication, secure transactions and user engagement tailored for partner collaboration and customer satisfaction at every stage.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-3.png",
            title: "Enterprise Portal Development",
            description:
              "Simplify internal operations with a centralized enterprise portal that boosts collaboration, enhances communication and improves productivity by giving teams secure access to the tools and data they need every day.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-4.png",
            title: "eLearning Portal Development",
            description:
              "Create interactive learning journeys with our eLearning portal development solutions featuring progress tracking, custom dashboards, quizzes and reporting tools to engage students and improve knowledge delivery across digital platforms.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-5.png",
            title: "Healthcare Portal Development",
            description:
              "Improve patient outcomes with powerful healthcare portal development that ensures HIPAA compliance, real-time data sharing, secure messaging and easy appointment scheduling to build trust, protect privacy and streamline care delivery.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-2.png",
            title: "Recruitment Portals",
            description:
              "Our advanced recruitment portals simplify hiring with smart job listings, easy-to-search resume databases and seamless applicant tracking tools that help recruiters and job seekers connect quickly, efficiently and successfully.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-1.png",
            title: "Ecommerce Portals",
            description:
              "Boost conversions and drive unstoppable growth with high-performance ecommerce portals featuring secure checkouts, dynamic product catalogs, multi-vendor capabilities and intuitive customer dashboards built for trust, convenience and limitless scalability.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-3.png",
            title: "Web Portal Maintenance",
            description:
              "Your portal deserves round-the-clock care. Our web portal maintenance services deliver proactive updates, security patches, and performance monitoring to ensure your platform stays fast, reliable, and business-ready every day.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Web Portal Development?"
        paragraph="We offer expert web portal development that delivers sleek, high-performing portals, optimizing tasks, enhancing user experience and driving real business growth through smart, scalable digital solutions.

"
        boxes={[
          {
            image: "/imgs/circle/circle-icon-21.png",
            title: "Expertise & Experience",
            description:
              "With years of experience, Crescentic Digital crafts expert web portal development services by blending sector knowledge and creative design to deliver user-centric, scalable portals that meet real-world functionality and performance demands.",
          },
          {
            image: "/imgs/circle/circle-icon-22.png",
            title: "Tailored Solutions",
            description:
              "No two businesses are alike. Our custom web portal development ensures every portal aligns with your unique brand, business goals and audience whether you're scaling a startup or refining an enterprise platform.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-23.png",
            title: "SEO & Performance Focus",
            description:
              "We build b2b and b2c portal development solutions designed for fast loading, seamless navigation and top SEO performance ensuring higher rankings, better user engagement and stronger business results.",
          },
          {
            image: "/imgs/circle/circle-icon-24.png",
            title: "Security & Scalability",
            description:
              "Every enterprise portal is developed with robust security and future growth in mind. From encrypted architecture to scalable upgrades, we ensure your portal evolves securely with your expanding business needs.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "What makes a web portal better than a regular website?",
            answer:
              "Web portal development services go beyond static websites by offering real-time data, secure logins, and integrations that streamline operations, boost productivity, and provide a more interactive and customized user experience.",
          },
          {
            question:
              " How do I know if my business needs a custom web portal?",
            answer:
              "If you require user dashboards, data automation, or client logins, an elearning portal or tailored solution can simplify processes, improve collaboration, and enhance both internal operations and customer-facing experiences effectively.",
          },
          {
            question: "What industries can benefit from Web Portal Services?",
            answer:
              "From healthcare portal managing patient data to retail portals improving service, nearly every industry benefits. Portals enhance communication, reduce digital friction, and support seamless interactions across users, staff, and clients.",
          },
          {
            question: " How long does it take to develop a web portal?",
            answer:
              "Development time varies. A recruitment portal may take weeks, while larger platforms need months. We ensure timely delivery, balancing speed and quality to meet your business goals without cutting essential features.",
          },
          {
            question: "What happens after my web portal is launched?",
            answer:
              "We continuously support your web portal development services with upgrades, performance monitoring, and security enhancements. Our team ensures your portal scales smoothly, runs reliably, and evolves with your growing business needs.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
