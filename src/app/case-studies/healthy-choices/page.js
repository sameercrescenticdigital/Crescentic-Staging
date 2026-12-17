import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Testimonials from "@/app/components/global-components/Testimonials/Testimonials";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import Image from "next/image";
import ArticleSchema from "@/app/components/global-components/article-schema/ArticleSchema";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/healthy-choices" },
  title: "Healthy Choices Meal Delivery App & Bilingual Website Case Study",
  description:
    "See how Crescentic Digital built a bilingual English-Arabic website and mobile app for Healthy Choices, with meal plans, delivery scheduling and order tracking.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/healthy-choices",
  },
  keywords: [
    "Healthy Choices case study",
    "health & wellness app",
    "meal prep delivery",
    "mobile ordering system",
    "custom meal plans",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Growth Within 3 Months", target: 2.5, suffix: "x" },
    { label: "Increase Order Volume", target: 60, suffix: "%" },
    { label: "Page Load Time", target: 2.3, suffix: "s" },
    { label: "Reduced Manual Order Processing", target: 45, suffix: "%" },
    { label: "Verified Pro Accounts", target: 100, suffix: "+" },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/healthy-choices-title.png" type="Article" />
      <HeroCaseBanner
        title="Healthy Choices"
        subtitle="Case Study"
        industry="    Industry: Health & Wellness – Ready-to-Eat Meal Prep & Delivery"
        description=" Design and Develop a Website in English and Arabic and Mobile
                Application with proper UX & UI Design."
        imageSrc="/imgs/case-study/healthy-choices-title.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <>
        <section className="bg-gray-100 py-16">
          <div className="container mx-auto px-4">
            <div className="w-full text-black">
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Challenge
              </h2>

              {/* Paragraph 1 */}
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                Healthy Choice has a large following of loyal customers who
                enjoyed their chef-prepared, healthy meals. Customers had to
                place their orders on a PC because they lacked a mobile app.
                Mobile users found this difficult, which decreased client
                retention and number of orders.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs8-img1.png"
                width={1300}
                height={700}
                className="object-cover w-full rounded-2xl my-6"
                alt="Healthy Choices meal delivery website and mobile app shown on a laptop and phone"
                data-aos="zoom-in"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-10" data-aos="fade-up">
                Moreover, their system lacked a meal delivery function. It was
                difficult for customers to track their orders or select delivery
                windows. In order for Healthy Choice to expand into new
                locations more quickly, they required a simple and complete
                interface that allowed users to explore meals, select delivery
                days and manage subscriptions.
              </p>

              {/* Two Images Side-by-Side */}
              <div className="grid md:grid-cols-2 gap-6" data-aos="fade-up">
                <Image
                  src="/imgs/case-study/cs8-img2.png"
                  width={640}
                  height={490}
                  className="object-cover w-full rounded-2xl"
                  alt="Healthy Choices branded meal bowl with beef noodles"
                />
                <Image
                  src="/imgs/case-study/cs8-img3.png"
                  width={640}
                  height={490}
                  className="object-cover w-full rounded-2xl"
                  alt="Healthy Choices website homepage on a laptop surrounded by fresh vegetables"
                />
              </div>
            </div>
          </div>
        </section>
        <section
          className="bg-white py-16"
          style={{ backgroundImage: "url('/imgs/3d-bg-3.png')" }}
        >
          <div className="container mx-auto px-4">
            <div className="text-black text-center">
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Solution
              </h2>

              {/* Paragraphs */}
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                A clever and user-friendly mobile application was created
                specifically for Healthy Choice by Crescentic Digital. Consumers
                can now use their phones to order meals, look through weekly
                menus and have it delivered right to their homes. The app also
                makes it easier to start, stop or change meal plans.
              </p>
              <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
                We included useful features like push notifications for new
                menus or promotions, delivery tracking and adaptable delivery
                days. Admin interface helps Healthy Choice to easily edit meals,
                manage orders and control delivery zones. The app improves the
                user experience and also helps Healthy Choice to stand out in a
                competitive market and boost its growth.
              </p>

              {/* Video */}
              <div
                className="relative pb-[56.25%] h-0 overflow-hidden rounded-2xl mb-10"
                data-aos="zoom-in"
              >
                <video
                  controls
                  preload="metadata"
                  poster="/imgs/case-study/healthy-choices-video-thumb.webp"
                  width={1280}
                  height={720}
                  title="Healthy Choices meal delivery app case study video"
                  aria-label="Healthy Choices meal delivery app case study video"
                  className="absolute top-0 left-0 w-full h-[90%] rounded-2xl object-cover"
                >
                  <source src="/videos/Healthy-choices.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "VideoObject",
                      name: "Healthy Choices Meal Delivery App Case Study",
                      description: "A walkthrough of the Healthy Choices mobile app built by Crescentic Digital, covering sign-up, meal goals, allergies, delivery days and time slots, and subscription management.",
                      thumbnailUrl: "https://www.crescenticdigital.com/imgs/case-study/healthy-choices-video-thumb.webp",
                      uploadDate: "2025-07-18T00:00:00+05:00",
                      contentUrl: "https://www.crescenticdigital.com/videos/Healthy-choices.mp4",
                      duration: "PT58S",
                    }),
                  }}
                />
              </div>

              {/* List Heading */}
              <h4
                className="text-left text-xl md:text-2xl font-bold mb-4"
                data-aos="fade-up"
              >
                Key Solution Highlights:
              </h4>

              {/* List */}
              <ul
                className="text-left text-base md:text-lg list-disc pl-5 space-y-2"
                data-aos="fade-up"
              >
                <li>
                  For easy ordering and delivery of nutritious meals, a custom
                  mobile app was created.
                </li>
                <li>
                  Delivery system connected with user preferences, customizable
                  scheduling and real-time tracking.
                </li>
                <li>
                  Smart suggestions and customized meal programs boost customer
                  happiness and loyalty.
                </li>
                <li>
                  Customer service, order management and menu revisions are made
                  simple using the admin interface.
                </li>
                <li>
                  Push alerts boost interaction and encourage regular purchases.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </>
      <OrangeBar2 counters={customCounters} />
      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="Healthy Choice"
        logo="/imgs/NewBrand-logos/healthy choices.webp"
        // className={"min-h-[400px]"}
        review={
          "I've worked with Crescentic Digital multiple times now, and every single time the experience has been outstanding. This project was no different. His WordPress/WooCommerce skills are excellent, communication is clear, and he delivers exactly what's needed with great attention to detail."
        }
        logoAlt={"Healthy Choice Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
