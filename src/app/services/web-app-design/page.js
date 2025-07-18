export const metadata = {
  title: "Web & App UI/UX Design Services | Crescentic Digital",
  description:
    "Get modern, user-centric web and app designs with Crescentic Digital. We focus on intuitive UX and stunning UI for better engagement and conversions.",
  keywords: [
    "UI/UX design",
    "app design",
    " web design services",
    " Crescentic design team",
    "responsive design",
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
        heading="Impressive Web & App Design Solutions"
        paragraph="Using our skills, we develop simple, intuitive designs that keep users interested and convert clicks into devoted clients."
        buttonText="Request a Custom Quote"
        buttonLink="#form-section"
        imageSrc="/imgs/services/title-18-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />

      <TwoColumnSection
        heading="Our Web & App Design Services"
        paragraph="Our web and app design services provide smooth, interesting, and easy-to-use experiences that increase client happiness and conversions.  We create designs that look great on all platforms and devices."
        imageSrc="/imgs/services/img-18-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/web-app/icon-1-1.png",
            title: "Custom Design Solutions",
            description:
              "To provide a distinctive, customised user experience, we provide bespoke designs based on your brand and objectives.  Each design component is created with your company's needs and audience in mind.",
          },
          {
            image: "/imgs/services/web-app/icon-1-2.png",
            title: "Mobile-Friendly Designs",
            description:
              "Our designs are mobile-friendly, guaranteeing quick loading times and simple navigation.  We provide responsive designs that work on all devices, ensuring a smooth and simple user experience.",
          },
          {
            image: "/imgs/services/web-app/icon-1-3.png",
            title: "User Experience Focus",
            description:
              "We prioritise user experience (UX) to make your website user-friendly and simple.  Our designs increase engagement and conversions by making sure consumers know precisely where to go.",
          },
          {
            image: "/imgs/services/web-app/icon-1-4.png",
            title: "User Interface Design",
            description:
              "We design aesthetically pleasing user interfaces (UI) with intuitive layouts, eye-catching graphics and clear buttons.  Your website or app will look fantastic and be simple to use due to our designs.",
          },
          {
            image: "/imgs/services/web-app/icon-1-5.png",
            title: "SEO Optimized Design",
            description:
              "We create applications and websites that are optimised for search engines to raise your rankings.  As our designs are optimised for increased exposure, people will be able to locate and interact with your information with ease.",
          },
          {
            image: "/imgs/services/web-app/icon-1-6.png",
            title: "Ongoing Support & Maintenance",
            description:
              "After launch, we continue to help you.  We keep an eye on your website and make sure it is optimised, functioning and up to date.  Problems can always be fixed and your design can always be improved.",
          },
        ]}
      />
      <CardsSection
        sectionTitle="Web & App Design ServicesProcess"
        sectionParagraph="Our approach to web and app design is easy and successful.  To make sure your product stands out and works effectively, we focus on designing designs that are attractive, practical and easy to use."
        cards={[
          {
            number: "01",
            title: "Discovery & Research",
            description:
              "We begin by learning about your audience and company goals.  We can provide designs that complement your vision and satisfy the demands of your consumers by using the knowledge we get from research.",
          },
          {
            number: "02",
            title: "Wireframing & Prototyping",
            description:
              "To describe the design and functionality, we develop wireframes and prototypes.  This enables us to test concepts, refine them and make sure the design works before proceeding.",
          },
          {
            number: "03",
            title: "Design & Visuals",
            description:
              "Our design team ensures a polished and appealing appearance by bringing the wireframes to life with gorgeous graphics, such as logos, colours and typography that complement your brand.",
          },
          {
            number: "04",
            title: "Development & Testing",
            description:
              "We create the app or website and carry out thorough testing when the design is complete.  This guarantees that everything functions properly across a range of devices and loads quickly.",
          },
          {
            number: "05",
            title: "Launch & Implementation",
            description:
              "We take care of your website or app's launch, making sure everything goes according to plan.  Our staff is there to keep an eye on the process and guarantee an easy user interface and transfer.",
          },
          {
            number: "06",
            title: "Ongoing Support & Updates",
            description:
              "We provide ongoing assistance and frequent updates to maintain the optimisation of your website or app after launch.  We're always willing to address any problems and make changes.",
          },
        ]}
      />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Web & App Design Services?"
        paragraph="We provide premium, easily navigable web and app designs customised for your company.  Our designs are aesthetically pleasing, useful and user engagement-optimized."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-80.png",
            title: "Custom Designs for Unique Businesses",
            description:
              "Our unique web and app designs are made to match your audience, brand identity and goals, guaranteeing a unique user experience that makes a statement in the marketplace.",
          },
          {
            image: "/imgs/circle/circle-icon-81.png",
            title: "User-Centered Design Approach",
            description:
              "The user experience is the main emphasis of our design approach, which guarantees that your website or app is simple to use, intuitive and provides a smooth experience that keeps customers interested.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-82.png",
            title: "Responsive & Mobile-Friendly Designs",
            description:
              "We make adaptable designs that adjust to different screen sizes so that people can visit your website from anywhere at any time. This ensures smooth operation on PCs, tablets and mobile devices.",
          },
          {
            image: "/imgs/circle/circle-icon-83.png",
            title: "Ongoing Support & Maintenance",
            description:
              "To keep your website or app functioning properly, we provide ongoing support and upkeep.  Our staff is constantly on hand to address problems, provide updates and enhance customer experience.",
            reverse: true,
          },
        ]}
      />
      <FaqSection
        heading="FAQS"
        faqs={[
          {
            question:
              "Why does my website look good but still fail to get customers?",
            answer:
              " Many people have good-looking sites, but they don’t get leads because the layout confuses users or hides the important stuff. We design clear paths so people know where to go. Our team makes every page easy to use and focused on getting results.",
          },
          {
            question: " Why is my app slow or hard to use on some phones?",
            answer:
              " Some apps crash or feel slow because they weren’t built with real users in mind. We design and build apps that work smoothly on all devices. Our designers test every step to make sure your users stay happy and never get stuck.",
          },
          {
            question: "Why do users leave my site after just a few seconds?",
            answer:
              " Many users leave fast when pages take too long to load or feel too busy. We build websites that load fast and guide users to take action. Our team knows what keeps people engaged and what makes them click away.",
          },
          {
            question:
              "Why don’t people understand what my app or site does right away?",
            answer:
              " If your message isn’t clear, users get lost and leave. We shape the design and content to match how people think and what they want to see first. We’ve done this for years and know how to keep things simple and sharp.",
          },
          {
            question:
              "Why is it so hard to update my website or app when my business changes?",
            answer:
              " Old designs often break or take forever to update. We use smart tools and layouts that grow with your business. Our team builds with flexibility in mind so changes take minutes, not months.",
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
