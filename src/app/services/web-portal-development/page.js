export const metadata = {
  title: "Web Portal Development Company | Custom Portals for B2B & Enterprise",
  description:
    "Build secure, scalable, and user-friendly web portals tailored to your business needs. B2B, customer, and enterprise-grade solutions.",
  keywords: [
    "Portal development Services",
    "web portal development",
    "web portal development services",
    "web portal development Company",
    "Custom web portal development",
    "web portal Developers",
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

export default function ShopifyDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.png"
        heading="Build Smart with Our Web Portal Development Services"
        paragraph="Achieve growth with our web portal development services that simplify complexity into powerful, scalable and future-ready platforms."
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
              "Generic solutions can slow you down. Our custom web portal development services are built around your unique workflows, user roles and business needs, ensuring efficiency, flexibility and a tailored digital experience.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-2.png",
            title: "B2B and B2C Portal Development",
            description:
              "Connecting with partners or customers shouldn’t be complicated. We build scalable B2B and B2C portals that support smooth transactions, secure communication and meaningful engagement, ensuring that your business grows confidently.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-3.png",
            title: "Enterprise Portal Development",
            description:
              "Managing teams or internal operations can get messy without the right tools. Our enterprise portal development services improve communication, collaboration and data access across departments with secure, centralized digital workspaces.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-4.png",
            title: "eLearning Portal Development",
            description:
              "Traditional learning methods lack engagement or tracking. Our eLearning portal development includes modules, dashboards, quizzes and progress tracking to create smooth, interactive learning experiences for students and instructors alike.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-5.png",
            title: "Healthcare Portal Development",
            description:
              "Patient care depends on smooth, secure interactions. Our HIPAA-compliant healthcare portal development supports appointment booking, patient-doctor communication, along with data sharing while maintaining privacy and peace of mind.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-2.png",
            title: "Job & Recruitment Portals",
            description:
              "Recruitment can be slow or disorganized. Our job portal solutions include resume databases, job listings and applicant tracking systems to improve hiring for both recruiters and job seekers.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-1.png",
            title: "Ecommerce Portals",
            description:
              "Selling online takes more than just a product page. Our ecommerce portals include multi-vendor support, secure checkouts, product catalogs and customer dashboards designed for conversions and scalable online growth.",
          },
          {
            image: "/imgs/services/web-portal/icon-1-3.png",
            title: "Portal Maintenance & Support",
            description:
              "Launching is just the beginning. Our web portal development services provide continuous portal maintenance, security updates, performance monitoring to keep your web portal fast, secure and fully functional every day.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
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
              "With years of experience in WordPress development, our team has successfully delivered diverse projects across industries from simple landing pages to complex multisite ecosystems. We combine creative design with solid technical execution.",
          },
          {
            image: "/imgs/circle/circle-icon-22.png",
            title: "Tailored Solutions",
            description:
              "Crescentic Digital have years of experience in web portal development and have produced everything from easy portals to advanced systems. Our team combines strong technical expertise from a variety of sectors with creative design.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-23.png",
            title: "SEO & Performance Focus",
            description:
              "Our portal development services are built with speed and search engine optimization in mind. We create portals that rank higher, load faster and transform visitors into satisfied and loyal consumers.",
          },
          {
            image: "/imgs/circle/circle-icon-24.png",
            title: "Security & Scalability",
            description:
              "We create safe portals with the ability to grow as a reputable web portal development company. We guarantee the security and scalability of your platform, from firewalls to additional upgrades.",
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
              "Real-time data, clever integrations and customized user access are all provided by a web portal. Web portal development, as opposed to regular web development, focuses on enhancing user tasks, productivity and engagement through unique and exciting features.",
          },
          {
            question:
              " How do I know if my business needs a custom web portal?",
            answer:
              "You probably need custom web portal development if your company needs user dashboards, logins or data management solutions. It facilitates task automation, streamlines processes and improves the online experience for your workers and clients.",
          },
          {
            question: "What industries can benefit from Web Portal Services?",
            answer:
              "Web portal development services are advantageous for almost every area, including healthcare, education, banking and retail. Portals reduce digital tasks and enhance overall business communication and operations, whether they are customer self-service features or employee portals.",
          },
          {
            question: " How long does it take to develop a web portal?",
            answer:
              "The size, characteristics and details of the portals affect the timeline. While sophisticated systems take months, a basic portal could take weeks. As a web portal development company, we provide work quickly without sacrificing features or quality.",
          },
          {
            question: "What happens after my web portal is launched?",
            answer:
              "We offer updates, support and enhancements following launch. Our web portal developers make sure that everything functions well, is safe and expands to meet your demands so that you are never left to handle things on your own after creation.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
