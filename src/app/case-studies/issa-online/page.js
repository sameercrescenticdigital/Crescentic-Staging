import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";
import Testimonials from "@/app/components/global-components/Testimonials/Testimonials";

import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import ArticleSchema from "@/app/components/global-components/article-schema/ArticleSchema";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/issa-online" },
  title: "ISSA Online Fitness Training: Transforming Digital Health",
  description:
    "Explore our case study on building a custom training platform for ISSA, featuring workout tracking and seamless student management systems.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/issa-online",
  },
  keywords: [
    "Online Fitness Training",
    "Learning Management System",
    "Workout Tracking App",
    "Health Tech Solutions",
    "Student Management Portal",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Conversion Rate Increased", target: 18, suffix: "%" },
    { label: "CTR Improved", target: 22, suffix: "%" },
    { label: "Cart Abandonment Reduced", target: 27, suffix: "%" },
    { label: "Page Deployment Time Reduced", target: 35, suffix: "%" },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/Issa-title.png" type="Article" />
      <HeroCaseBanner
        title=" IssaOnline"
        subtitle="Case Study"
        industry="Industry: Online Training , Fitness Certification"
        description="We redesigned the ISSA Online website with a strong CRO strategy to improve user flow, clarity, and engagement."
        imageSrc="/imgs/case-study/Issa-title.png"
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
              <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
                ISSA Online’s existing website required a strategic
                transformation to better align with modern user expectations and
                conversion-driven design principles. While the brand held strong
                authority in the fitness education industry, the digital
                experience did not fully support its growth objectives.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs9-img1.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The primary challenge was to redesign the platform into a
                conversion-focused, fully responsive experience without
                compromising brand credibility, trust, or professionalism. The
                website needed to serve multiple user segments aspiring fitness
                professionals, returning students, and information seekers all
                with different goals and decision-making behaviors.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs9-img2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs9-img3.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="bg-white py-16"
          style={{ backgroundImage: "url('/imgs/3d-bg-3.png')" }}
        >
          <div className="container mx-auto px-4">
            <div className="w-full  text-black">
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Solution
              </h2>

              {/* Paragraph 1 */}
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                We redesigned the complete website experience in Figma with a
                strong Conversion Rate Optimization (CRO) approach and
                mobile-first responsiveness.
              </p>
              <ul
                className="text-black space-y-4 list-disc pl-5 mb-3"
                data-aos="fade-up"
              >
                <li className="text-lg">
                  Creating a clear user flow to guide visitors toward enrollment
                </li>
                <li className="text-lg">
                  Designing high-impact CTAs with strategic placement
                </li>
                <li className="text-lg">
                  Improving visual hierarchy, spacing, and readability
                </li>
                <li className="text-lg">
                  Building a fully responsive mobile design system
                </li>
                <li className="text-lg">
                  Using modern UI patterns to enhance trust and usability
                </li>
              </ul>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/cs9-img-4.png"
                  alt="case study"
                  fill
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                />
              </div>
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Results
              </h2>

              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-5" data-aos="fade-up">
                The CRO-focused redesign of ISSA Online transformed the platform
                into a conversion-optimized enrollment engine. By simplifying
                the user journey, improving content hierarchy, and strengthening
                calls-to-action across key touchpoints, the new experience
                significantly reduced friction in the enrollment funnel.
                Prospective students benefited from clearer certification
                pathways, improved trust signals, and a mobile-optimized
                interface resulting in an 18% increase in overall conversion
                rates and a noticeable uplift in completed enrollments.
                Strategic landing page optimization and A/B-tested CTA
                placements drove a 22% improvement in click-through rates, while
                streamlined checkout and payment flows reduced cart abandonment
                by 27%.
              </p>
            </div>
          </div>
        </section>
      </>
      <OrangeBar2 counters={customCounters} />

      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="ISSA Online"
        logo="/imgs/NewBrand-logos/issa-short2.avif"
        review={
          "Crescentic Digital delivered an exceptional high-fidelity Shopify redesign with a strong CRO focus. The first draft was ready within 24 hours, and the attention to detail exceeded expectations. Highly recommended!"
        }
        logoAlt={"ISSA Online Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
