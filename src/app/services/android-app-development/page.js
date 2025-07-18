export const metadata = {
  title: " Android App Development Services | Kotlin & Java Experts",
  description:
    "Get secure, high-performance Android apps tailored to your business goals. Native development with Kotlin/Java.",
  keywords: [
    "Android app development",
    " Kotlin developers",
    " native Android apps",
    "mobile app services",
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
        heading="Smart and Functional App Development"
        paragraph="We develop Android apps that are slick, quick and useful, with unique designs, clean code and all the functionality you want."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-8-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="End-to-End Android App Development Services"
        paragraph="We offer complete Android app development services, from planning and designing the app to launching it and providing continuing support.  Our group guarantees that your app will have scalable, high-performing and simple mobile experiences."
        imageSrc="/imgs/services/img-8-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/android/icon-1-1.png",
            title: "App Strategy Consulting",
            description:
              "Our experts help you in defining the goals, target audience and revenue strategy for your app. We guarantee established goals and the appropriate platform to support your vision.",
          },
          {
            image: "/imgs/services/android/icon-1-2.png",
            title: "Native App Development",
            description:
              "We create native apps using Kotlin or Java that are quick and fluid, allowing you to take advantage of all of Android's features and hardware capabilities.",
          },
          {
            image: "/imgs/services/android/icon-1-3.png",
            title: "UI/UX Design",
            description:
              "Our design team follows Google's Material design standards to provide aesthetically pleasing and simple designs that guarantee a smooth, user-friendly experience on all devices.",
          },
          {
            image: "/imgs/services/android/icon-1-4.png",
            title: "Play Store Deployment",
            description:
              "Our team offers expert support with Google Play app launch, metadata management, listing optimization, version control and making sure your app successfully reaches a worldwide audience.",
          },
          {
            image: "/imgs/services/android/icon-1-5.png",
            title: "App Maintenance Support",
            description:
              "After the app is out, we keep an eye on its functionality, address problems, update features and make sure it works with the latest Android OS versions to keep users happy.",
          },
          {
            image: "/imgs/services/android/icon-1-4.png",
            title: "API Backend Integration",
            description:
              "To ensure safe and seamless data transfer across all parts, we interface your app with crucial backend systems like CRMs, payment gateways and third-party services.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Android App Development Process"
        sectionParagraph="Our Android app development process uses an agile, transparent methodology that fulfills technical specifications and commercial goals to guarantee high-quality, user-focused products."
        cards={[
          {
            number: "01",
            title: "Requirement Gathering & Analysis",
            description:
              "Understanding your target market, business demands and technological requirements is the first step in helping us develop a clear plan for your app that will help it achieve its goals.",
          },
          {
            number: "02",
            title: "Wireframing & Prototyping",
            description:
              "We create interactive designs and wireframes to show the features and flow of the app, allowing for early user feedback to improve the experience before the implementation.",
          },
          {
            number: "03",
            title: "UI/UX Design",
            description:
              "Utilizing Google's Material Design principles, our team creates user-friendly, mobile-first interfaces that are simple and eye-catching. The smooth navigation ensures a smooth and captivating app engagement.",
          },
          {
            number: "04",
            title: "Agile Development (Sprints)",
            description:
              "We employ agile sprints for continuous improvement, which allows for quicker product rollouts, more flexibility and ongoing real-time input to improve the app and make sure it adapts well to user demands.",
          },
          {
            number: "05",
            title: "QA, Testing & Play Store Submission",
            description:
              "To guarantee security, flawless performance and maximum functionality, we carry out extensive human and automated testing. We also monitor the submission of your app to the Google Play Store.",
          },
          {
            number: "06",
            title: "Ongoing Support & Updates",
            description:
              "We provide ongoing assistance after launch, tracking app performance, resolving issues and releasing updates to keep your app operating smoothly and efficiently.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Android App Development?"
        paragraph="We provide professional Android app development, offering dependable, high-performing solutions customized to meet your requirements.  We guarantee flawless execution from beginning to end while maintaining dedication to your goals."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-29.png",
            title: "15+ Years of Proven Android Excellence",
            description:
              "With more than 15 years of expertise, we have produced outstanding Android apps for a variety of sectors, always surpassing customer expectations and guaranteeing excellent performance, scalability and user happiness.",
          },
          {
            image: "/imgs/circle/circle-icon-30.png",
            title: "UX-First, Security-Driven Approach",
            description:
              "From design to deployment, we guarantee enterprise-grade security while concentrating on producing user-friendly interfaces that provide your users a seamless and secure software.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-31.png",
            title: "Native Development (Kotlin/Java)",
            description:
              "We utilize Java and Kotlin to write clean, efficient code that gives you complete control over the functionality and integrations of your program, guaranteeing great dependability and smooth interaction with Android's hardware features.",
          },
          {
            image: "/imgs/circle/circle-icon-32.png",
            title: "Transparent, Agile Delivery",
            description:
              "To guarantee that your software develops effectively and meets your objectives, our agile methodology involves you at every level of the process and offers real-time information and distinct milestones.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question: "How long does it take to build an Android app?",
            answer:
              "The development time varies based on app complexity. Simple apps take a few months. More complex ones may take longer. We’ll provide a timeline based on your requirements.",
          },
          {
            question: "Can you integrate third-party services into my app?",
            answer:
              "Yes, we can integrate APIs, plugins, and other third-party services into your app.",
          },
          {
            question: "Will my Android app be secure?",
            answer:
              "Yes! We focus on implementing the best security measures. Data encryption and secure authentication is included in our service. We aim to protect your app and users from potential threats.",
          },
          {
            question: "Do you provide app updates and maintenance?",
            answer:
              "Yes. We offer ongoing support, updates, and maintenance. Your app stays relevant, secure, and fully functional over time with us.",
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
