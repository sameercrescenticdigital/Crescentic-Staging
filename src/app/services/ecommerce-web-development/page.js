export const metadata = {
  title: " eCommerce Development Services | Shopify, Magento, WooCommerce",
  description:
    "Boost sales with high-performing eCommerce websites. We specialize in Shopify, Magento, WooCommerce, and custom storefronts with CRO & SEO built in.",
  keywords: [
    "eCommerce development",
    "Shopify development",
    "Magento developers",
    "WooCommerce websites",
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
        heading="Create Consistent Revenue with eCommerce"
        paragraph="Use our experience to build your eCommerce store to boost conversions, attract traffic and guarantee consistent revenues."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-3-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Ecommerce Web Development Services"
        paragraph="To make your platform stand out and be successful, we provide professional eCommerce web development services that are meant to improve user experience, sales and shop performance."
        imageSrc="/imgs/services/img-3-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/ecommerce/icon-1-1.png",
            title: "Custom eCommerce Web Design",
            description:
              "We develop unique and attractive websites for your company.  We guarantee a smooth user experience with our designs, allowing clients to explore and purchase with ease.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-2.png",
            title: "Shopping Cart Integration",
            description:
              "A smooth and simple checkout process is guaranteed by our shopping cart integration services.  To make your clients' transactions simple and safe, we use reliable and safe payment channels.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-3.png",
            title: "Responsive eCommerce Websites",
            description:
              "We create eCommerce websites that are responsive, meaning they look fantastic on all screens and provide a smooth purchasing experience for your consumers on desktops, tablets and smartphones.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-4.png",
            title: "Inventory Management Solutions",
            description:
              "Real-time supply monitoring is made easier with our inventory management services.  This guarantees that your clients' orders are fulfilled smoothly, lowers mistakes and increases product availability.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-5.png",
            title: "SEO Optimization for eCommerce",
            description:
              "We improve your eCommerce website's exposure and rating by optimizing it for search engines.  Your store's revenues and organic traffic can both rise with our SEO strategies.",
          },
          {
            image: "/imgs/services/ecommerce/icon-1-4.png",
            title: "Payment Gateway Integration",
            description:
              "We include secured payment methods to guarantee the security of your clients' transactions.  Multiple payment options are supported by our systems, which improves consumer payments and boosts conversions.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />│
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for eCommerce Web Development?"
        paragraph="To help businesses succeed online, Crescentic Digital offers customized eCommerce solutions.  Our knowledgeable staff guarantees excellent development, a flawless user experience and ongoing support for the success of your online business."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-9.png",
            title: "Customized Solutions",
            description:
              "Since every company is different, we provide customized eCommerce solutions that fit your goals, brand and target market, guaranteeing a perfect match for your store's needs.",
          },
          {
            image: "/imgs/circle/circle-icon-10.png",
            title: "Mobile-Optimized Designs",
            description:
              "We design adaptable eCommerce websites that offer a remarkable shopping experience across all platforms, enabling consumers to purchase conveniently from anywhere at any time, in response to the growing number of mobile visitors.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-11.png",
            title: "Strong Security",
            description:
              "By putting SSL certificates, secure payment gateways and other security measures in place, we put your store's security first, safeguarding consumer information and fostering confidence with each transaction.",
          },
          {
            image: "/imgs/circle/circle-icon-12.png",
            title: "Proven Results in Boosting Conversions & Traffic",
            description:
              "Our expertise comes in creating eCommerce websites that yield quantifiable outcomes.  Our customized solutions regularly boost organic traffic, improve user engagement and increase conversions for long-term company success.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="FAQs"
        faqs={[
          {
            question: "Does eCommerce have transaction fees?",
            answer:
              " No, eCommerce doesn’t charge any extra transaction fees. You can use any payment processor you like without paying additional fees beyond your plan.",
          },
          {
            question: "What is API integration in eCommerce ?",
            answer:
              " API integration means connecting your eCommerce store to other tools like CRMs, ERPs, or shipping services. It helps automatically share and update information between systems.",
          },
          {
            question: "What’s included in your eCommerce development service?",
            answer:
              "Our eCommerce development service can include setting up your store, customizing its design, integrating apps or systems, and helping you manage products and orders.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
