import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/maintenance-and-support" },
  title:
    "Maintenance and Support for Seamless Operations | Crescentic Digital",
  description:
    "Ensure seamless operations with our maintenance and support solutions. From security maintenance to 24/7 support, we keep your systems secure and optimized.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/maintenance-and-support",
  },
  keywords: [
    "performance optimization",
    "user support",
    "maintenance services",
    "maintenance and support",
    "technical support",
    "system performance monitoring",
    "software updates",
    "maintenance and support services ",
    "data backup solutions",
    "security maintenance",
    "cloud storage ",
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

export default function BigCommerceDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Maintenance and Support Services for Seamless Operations"
        paragraph="Keep your systems running smoothly with our maintenance and support services. We offer continuous updates, optimization, and support to keep your business secure, and always up-to-date."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        headingClass="typewriter-effect"
        imageSrc="/imgs/services/title-37-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Maintenance Services"
        paragraph="Our maintenance services offer reliable, scalable solutions that address every aspect of system upkeep, ensuring your infrastructure remains secure, optimized, and always ready for growth."
        imageSrc="/imgs/services/img-37-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/m&s/icon-1-1.png",
            title: "24/7 Technical Support",
            description:
              "Always need help, anytime? Our technical support team is available 24/7 to resolve issues quickly, ensuring minimal downtime and keeping your operations running smoothly no matter the time or complexity.",
          },
          {
            image: "/imgs/services/m&s/icon-1-2.png",
            title: " System Performance Monitoring",
            description:
              "Want to avoid unexpected disruptions? With our system performance monitoring, we proactively detect potential issues, ensuring your systems run efficiently and reducing the risk of any operational downtime.",
          },
          {
            image: "/imgs/services/m&s/icon-1-3.png",
            title: "Security Maintenance",
            description:
              "How secure is your system? Our security maintenance offers regular audits, vulnerability scans, and updates, keeping your business protected from cyber threats and ensuring your infrastructure stays safe from attacks",
          },
          {
            image: "/imgs/services/m&s/icon-1-4.png",
            title: " AI Customer Support",
            description:
              "Struggling with delayed responses? Our AI customer support systems resolve issues instantly, provide personalized replies, and reduce wait times dramatically. With dependable service available anytime, customers stay satisfied, and businesses achieve long-term trust effortlessly.",
          },
          {
            image: "/imgs/services/m&s/icon-1-5.png",
            title: "Software Updates & Patches",
            description:
              "Keep your systems up to date! Our software updates and patches ensure your infrastructure is secure, running smoothly, and equipped with the latest features and security fixes to enhance performance.",
          },
          {
            image: "/imgs/services/m&s/icon-1-6.png",
            title: "Data Backup Solutions",
            description:
              "Worried about data loss? Our data backup solutions securely store your critical business data, ensuring easy recovery and safeguarding against emergencies, so your business continues smoothly without interruptions.",
          },
          {
            image: "/imgs/services/m&s/icon-1-7.png",
            title: "User Support Services",
            description:
              "Want a seamless user experience? Our user support services focus on quick issue resolution and responsive assistance, ensuring smooth interactions and consistent satisfaction for your users, every time.",
          },
          {
            image: "/imgs/services/m&s/icon-1-8.png",
            title: "Performance Optimization",
            description:
              "Is your system running at full speed? Our performance optimization services audit your infrastructure regularly to enhance speed, efficiency, and reliability, making sure your system meets growing demands and performs at its best.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Maintenance and Support"
        paragraph="Choose our maintenance and support for reliable, scalable, and secure solutions that keep your systems running smoothly. We provide tailored support designed to meet your unique business needs and ensure long-term success.
"
        boxes={[
          {
            image: "/imgs/circle/circle-icon-148.png",
            title: "Continuous System Monitoring",
            description:
              "We offer system performance monitoring to identify and resolve issues early. Our team ensures your infrastructure remains stable and secure, minimizing downtime and ensuring smooth business operations without disruptions.",
          },
          {
            image: "/imgs/circle/circle-icon-149.png",
            title: "Custom Support Solutions",
            description:
              "Our maintenance and support services are tailored to meet your business needs. Whether it's system optimization or technical issues, we provide personalized support to ensure your operations run smoothly and efficiently.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-150.png",
            title: "Efficient Troubleshooting",
            description:
              "With our expert technical support, we quickly diagnose and fix any technical problems. We ensure minimal disruption to your business by resolving issues efficiently, keeping your systems functioning without delays.",
          },
          {
            image: "/imgs/circle/circle-icon-151.png",
            title: " Proactive Maintenance Plans",
            description:
              "Our performance optimization services focus on keeping your systems up to date and running smoothly. Regular checkups, updates, and optimizations prevent issues before they affect your business, ensuring long-term success.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="What People Ask Frequently"
        faqs={[
          {
            question:
              " What makes your maintenance and support solutions different?",
            answer:
              "Our maintenance and support services are proactive, ensuring your systems stay secure and optimized. We provide continuous, personalized support tailored to your unique needs, keeping your operations running smoothly.",
          },
          {
            question: "How quickly can you respond to technical issues?",
            answer:
              "With our user support, we ensure rapid response times for all technical issues. We prioritize urgent concerns, resolving them swiftly to minimize downtime and get your systems back up and running.",
          },
          {
            question: " Do you provide support for both software and hardware?",
            answer:
              "Yes, our maintenance and support services cover both software and hardware. We ensure every component of your system is fully optimized and well-maintained for optimal performance and longevity.",
          },
          {
            question: "What’s included in your security maintenance solutions?",
            answer:
              "Our security maintenance solutions include regular vulnerability scans, updates, and real-time threat monitoring. We safeguard your systems against cyber threats, ensuring your infrastructure remains protected from security breaches.",
          },
          {
            question: "Can I scale my support services as my business grows?",
            answer:
              "Absolutely! Our cloud storage solutions are scalable to fit your business growth. We adjust our services to meet your evolving needs, ensuring your systems continue to perform efficiently as your business expands.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
