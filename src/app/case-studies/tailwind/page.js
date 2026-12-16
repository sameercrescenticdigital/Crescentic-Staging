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
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/tailwind" },
  title: " Secure Fintech App Development & UI/UX Case Study",
  description:
    "A deep dive into building a secure financial application featuring zero trust architecture and intuitive identity access management.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/tailwind",
  },
  keywords: [
    "Fintech App Development",
    "Mobile Wallet Design",
    "Secure Payment Gateway",
    "Financial UI/UX",
    "Identity Access Management",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Conversion Rate Increased", target: 17, suffix: "%" },
    { label: "CTR Improved", target: 25, suffix: "%" },
    { label: "Cart Abandonment Reduced", target: 28, suffix: "%" },
    { label: "Page Deployment Time Reduced", target: 38, suffix: "%" },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/Tailwind-title.png" type="Article" />
      <HeroCaseBanner
        title="Tailwind"
        subtitle="Case Study"
        industry="Industry: SaaS (Software as a Service) / Fintech"
        description="We Transforming a high-fidelity Figma dashboard into a responsive, high-performance Webflow platform."
        imageSrc="/imgs/case-study/Tailwind-title.png"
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
                The primary hurdle was the transition of intricate, data-heavy
                visualizations from Figma to a live environment. The original
                designs featured complex Revenue Growth charts and Transaction
                Activity feeds that required more than just static images; they
                needed to feel interactive and alive without sacrificing page
                performance.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs10-img1.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The UI relied heavily on a modern dark-mode aesthetic using
                "Glassmorphism" subtle background blurs, multi-layered
                gradients, and semi-transparent borders. Replicating these CSS
                effects in Webflow while ensuring they rendered consistently
                across all browsers (Chrome, Safari, Firefox) presented a
                significant technical styling challenge.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs10-img2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs10-img3.png"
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
                We quickly moved the project into Figma and delivered a complete
                visual redesign within two days. This included creating a
                refined logo in high-quality vector formats, establishing a
                sophisticated dark green and off-white color palette, and
                designing custom animations and subtle background elements to
                strengthen the brand identity. The website was then rebuilt in
                Webflow and launched within one week. The development focused on
                a clean, scalable structure and a smooth user experience. We
                implemented custom scroll animations, integrated a functional
                calendar embed, and streamlined the “Book a Demo” flow to
                improve engagement and conversions.
              </p>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/cs10-img4.png"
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
                The final delivery transformed the website into a professional,
                human-centric agency experience. The site now features fully
                responsive mobile design, high-fidelity brand assets, and a
                simplified two-service structure aligned with the company’s
                offerings. By removing technical issues and improving the user
                journey, the website became a high-performance conversion tool.
                The project concluded with a successful hand-off of the live
                Webflow site and a very satisfied client.
              </p>
            </div>
          </div>
        </section>
      </>
      <OrangeBar2 counters={customCounters} />

      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="Tailwind AI Agency"
        logo="/imgs/NewBrand-logos/tailwind-logo.webp"
        review={
          "Crescentic Digital delivered an exceptional high-fidelity Shopify redesign with a strong CRO focus. The first draft was ready within 24 hours, and the attention to detail exceeded expectations. Highly recommended!"
        }
        logoAlt={"Tailwind AI Agency Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
