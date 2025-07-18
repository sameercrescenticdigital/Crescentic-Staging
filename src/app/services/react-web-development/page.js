export const metadata = {
  title: "React JS Web Development Company | Crescentic Digital",
  description:
    "Scalable, fast, and secure web apps using React, Next.js, and modern JavaScript stacks. From SPAs to PWAs and full-stack builds.",
  keywords: [
    "React development",
    "React JS",
    "Next.js apps",
    "PWA development",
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
        heading="Creating Smart, Future-Ready React Websites"
        paragraph="We create optimized, high-performing React websites that are easy to use and trusted by teams who expect perfection."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-7-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our React Web Development Services"
        paragraph="We help businesses build powerful web and mobile apps using React, optimized for speed, usability, and growth. Whether you're starting from scratch or modernizing an existing app, our team delivers robust solutions tailored to your goals."
        imageSrc="/imgs/services/img-7-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/react/icon-1-1.png",
            title: " React JS Web Development",
            description:
              "We design unique React websites that are suited to your needs. They provide effortless integration and quick performance, making sure your website is unique with excellent functionality and user experience.",
          },
          {
            image: "/imgs/services/react/icon-1-2.png",
            title: "Migration to React JS",
            description:
              "Upgrade to React to improve your platform.  This improves performance, scalability and user interface progress, guaranteeing that your website remains effective and relevant in the rapidly evolving digital world of today.",
          },
          {
            image: "/imgs/services/react/icon-1-3.png",
            title: "React Native Mobile App Development",
            description:
              "Use React Native to create cross-platform iOS and Android mobile applications.  These apps are high-performing, reasonably priced and guarantee a flawless experience on all devices without sacrificing quality.",
          },
          {
            image: "/imgs/services/react/icon-1-4.png",
            title: "UI/UX Design & Front-End Optimization",
            description:
              "We optimize front-end architecture and create responsive, user-friendly interfaces to make sure your website is aesthetically pleasing, user-friendly and offers a captivating experience that draws users to return.",
          },
          {
            image: "/imgs/services/react/icon-1-5.png",
            title: "Backend Integration",
            description:
              "We provide real-time data changes, authentication and smooth communication between all components by connecting your React front-end to contemporary, scalable backends.",
          },
          {
            image: "/imgs/services/react/icon-1-4.png",
            title: "React QA, Testing & Code Audits",
            description:
              "Make sure your React app is safe, streamlined, and free of bugs, we do comprehensive QA, testing, and code audits.  By enhancing performance and dependability, this procedure provides the optimal user experience.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="React Web Development Process"
        sectionParagraph="Our React web development method depends on building scalable, engaging and quick websites that properly address your unique business requirements."
        cards={[
          {
            number: "01",
            title: "Requirement Gathering",
            description:
              "We begin by knowing your project specifications and commercial goals.  This enables us to create a unique React solution that exactly matches your vision and meets all of your requirements.",
          },
          {
            number: "02",
            title: "UI/UX Design",
            description:
              "Our design team develops responsive, user-friendly interfaces that improve user experience and provide seamless navigation.  To guarantee usability and engagement across all platforms, we give top priority to user-centered designs.",
          },
          {
            number: "03",
            title: "Development & Integration",
            description:
              "Using best practices, we create your React website and make sure it integrates properly with other systems and outside services.  This helps in developing a web solution that is scalable, effective and completely functional.",
          },
          {
            number: "04",
            title: "Testing & Quality Assurance",
            description:
              "To ensure a safe and bug-free website, we do thorough testing to find and address issues.  Our quality assurance method ensures that your React application is optimized for user experience, security and performance.",
          },
          {
            number: "05",
            title: "Deployment & Launch",
            description:
              "We deploy your React website to a secure environment when development and testing are finished.  We guarantee a flawless launch with no delays and smooth operation after the launch.",
          },
          {
            number: "06",
            title: "Post-Launch Support",
            description:
              "We offer ongoing support and maintenance after launch to ensure your website remains secure, updated and optimized. Our team helps with updates, bug fixes, and any new feature requirements.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for React Web Development?"
        paragraph="Trusted React JS experts delivering high-performance web and mobile apps that scale with your business."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-25.png",
            title: "100% Custom React Solutions",
            description:
              "We build every web solution from scratch using clean, efficient code, ensuring it’s fully tailored to your business needs without relying on pre-made templates or frameworks.",
          },
          {
            image: "/imgs/circle/circle-icon-26.png",
            title: "Full-Stack Development Expertise",
            description:
              "Our developers are experts in React, Next.js, TypeScript and Node.js, providing seamless integration between front-end and back-end, delivering powerful and smooth user experiences across the entire stack.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-27.png",
            title: "Lightning-Fast SPAs & PWAs",
            description:
              "We specialize in designing high-performance Single Page Applications (SPAs) and Progressive Web Apps (PWAs) that offer native-like experiences, ensuring fast load times and excellent user engagement.",
          },
          {
            image: "/imgs/circle/circle-icon-28.png",
            title: "Cross-Platform Mobile App Development",
            description:
              "Using React Native, we build mobile apps for both iOS and Android with a single codebase, offering cost-effective solutions that provide optimal performance across multiple platforms.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "What is a React Website?",
            answer:
              "A React website is a website built using React, a popular JavaScript library developed by Facebook for building user interfaces, especially for single-page applications (SPAs). React allows developers to create dynamic and interactive websites by breaking the interface into reusable components.",
          },
          {
            question: "When should I use React websites?",
            answer:
              "You should use React websites when building dynamic, interactive, and performance-oriented web applications. React is ideal for Single-Page Applications (SPAs) where seamless navigation and real-time updates are crucial. It's also great for interactive UIs, such as forms, live chats, and data-driven interfaces, due to its efficient handling of state and component-based structure. If your project requires scalability and maintainability, React’s modular design makes it easy to manage and update as your application grows.",
          },
          {
            question: "How do React websites help in UI development?",
            answer:
              "React websites enhance UI development by using a component-based architecture, efficient rendering with virtual DOM, declarative UI design, and reusable components, making interfaces dynamic, maintainable, and highly performant.",
          },
          {
            question: "Are React websites SEO-friendly?",
            answer:
              "Yes, react websites are rendered on the client-side, meaning they won’t affect SEO directly. However, for SEO purposes, you should ensure important content in websites is accessible to search engines and users alike, possibly using server-side rendering (SSR).",
          },
          {
            question: "How do React websites affect component styling?",
            answer:
              "React websites allow scoped, component-specific styling using CSS Modules or styled-components. It enables dynamic styling based on state or props, while maintaining flexibility for global styles and preventing style conflicts.",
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
