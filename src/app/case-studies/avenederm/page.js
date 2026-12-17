import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";

import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import ArticleSchema from "@/app/components/global-components/article-schema/ArticleSchema";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/avenederm" },
  title: " AveneDerm Scales B2B Skincare Sales with Magento",
  description:
    "Learn how AveneDerm built a secure Magento store for clinics and pharmacies, enabling role-based pricing, real-time stock and fast bulk ordering.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/avenederm",
  },
  keywords: [
    "AveneDerm case study",
    "Magento B2B store", 
    "dermatology eCommerce",
    "skincare supply chain",
    "bulk ordering system",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Growth Within 3 Months", target: 2.5, suffix: "x" },
    { label: "Increase Order Volume ", target: 60, suffix: "%" },
    { label: "Page Load Time", target: 2.3, suffix: "s" },
    { label: "Reduced Manual Order Processing", target: 45, suffix: "%" },
    { label: "Verified Pro Accounts", target: 100, suffix: "+" },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/Avene-derms-img.png" type="Article" />
      <HeroCaseBanner
        title=" AveneDerm’s"
        subtitle="Case Study"
        industry="Industry: Pharmaceuticals / Skincare – B2B Dermatology Products"
        description=" Developing a Scalable Magento B2B eCommerce Platform for
                AveneDerm’s Dermatology Supply Chain"
        imageSrc="/imgs/case-study/Avene-derms-img.png"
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
                AveneDerm wanted an eCommerce platform made just for
                dermatologists, pharmacies, and skincare clinics. They needed a
                system that could handle special business-to-business needs.
                This included things like giving different users the right
                access, showing prices based on customer levels, and making it
                easy to order in large amounts.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs7-img1.png"
                width={1300}
                height={900}
                alt="AveneDerm Magento B2B store homepage on a laptop showing a sensitive skin sun protection banner"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The client also needed a secure system to keep all transactions
                safe. It was important to protect sensitive customer and payment
                information. To allow customers to trust the platform with their
                most valuable business orders without worrying about delays or
                data dangers, it has to be dependable and quick.
              </p>

              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-10" data-aos="fade-up">
                At the same time, the design had to look clean and professional.
                It needed to fit the clinical skincare world while being easy to
                use. This way, doctors, pharmacists, and clinic staff could work
                smoothly without confusion, helping them focus on their core
                work while using the platform confidently.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs7-img2.png"
                    width={640}
                    height={490}
                    alt="AveneDerm B2B Order Products page on a laptop"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs7-img3.png"
                    width={640}
                    height={490}
                    alt="AveneDerm Our Purpose and Values page on a laptop"
                    className="object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16"  style={{ backgroundImage: "url('/imgs/3d-bg-3.png')" }}>
          <div className="container mx-auto px-4">
            <div className="w-full text-center text-black">
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Solution
              </h2>

              {/* Paragraph 1 */}
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                Crescentic Digital created a custom Magento B2B store just for
                dermatologists, pharmacies, and clinics. The platform was
                designed to handle the unique needs of the skincare industry. It
                offered professional pricing and product catalogs based on
                customer groups, making it easier to manage different buyer
                types.
              </p>

              {/* Paragraph 2 */}
              <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
                The system included an approval process for account creation,
                ensuring only verified medical professionals could register.
                This added security and trust to the platform. It helped
                AveneDerm maintain control over who could buy products and
                access special pricing, keeping their business reliable and
                professional.
              </p>

              {/* Video */}
              <div
                className="relative w-full pb-[56.25%] mb-8"
                data-aos="fade-up"
              >
                <video
                  controls
                  preload="metadata"
                  poster="/imgs/case-study/avene-video-thumb.webp"
                  width={1280}
                  height={720}
                  title="AveneDerm Magento B2B case study video"
                  aria-label="AveneDerm Magento B2B case study video"
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                >
                  <source src="/videos/Avene-derms.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "VideoObject",
                      name: "AveneDerm Magento B2B Case Study",
                      description: "How Crescentic Digital built a custom Magento B2B store for AveneDerm with professional pricing, verified accounts, real-time stock and bulk ordering for clinics and pharmacies.",
                      thumbnailUrl: "https://www.crescenticdigital.com/imgs/case-study/avene-video-thumb.webp",
                      uploadDate: "2025-07-18T00:00:00+05:00",
                      contentUrl: "https://www.crescenticdigital.com/videos/Avene-derms.mp4",
                      duration: "PT33S",
                    }),
                  }}
                />
              </div>

              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-5" data-aos="fade-up">
                Real-time inventory updates were linked to the ordering system,
                so customers always saw accurate stock levels. This prevented
                order delays and backorders. The platform made bulk ordering
                smooth and efficient, improving the buying experience for busy
                clinics and pharmacies by saving time and avoiding errors.
              </p>
            </div>
          </div>
        </section>
      </>
      <OrangeBar2 counters={customCounters} />
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-4 pt-10 pb-16 max-md:pb-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start">
            <div data-aos="fade-right">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/imgs/testimonial/PF.png"
                  alt="Pierre Fabre"
                  width={40}
                  height={40}
                  loading="lazy"
                  className="object-contain"
                />
              </div>
              <p className="text-xs tracking-widest uppercase text-white mb-1 text-[9px]">
                Laboratoires
              </p>
              <p className="text-xs font-bold tracking-widest uppercase text-white mb-2">
                Long-Term Partnership
              </p>
              <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-3 leading-tight">
                10+ Years of Trusted Digital Partnership with Pierre Fabre USA
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-white mb-4">
                Pierre Fabre USA is the American subsidiary of the global French healthcare
                and dermo-cosmetics group founded by Pierre Fabre. In the United States,
                the company focuses primarily on dermatology-driven skincare and specialty
                pharmaceuticals, bringing science-backed French formulations to the U.S. market.
              </p>
              <div className="flex flex-wrap items-center gap-2 md:gap-4">
                <Image src="/imgs/testimonial/avene.png" alt="Avène" width={70} height={30} loading="lazy" className="object-contain w-[60px] md:w-[90px]" />
                <Image src="/imgs/testimonial/ducray.png" alt="Ducray" width={70} height={30} loading="lazy" className="object-contain w-[60px] md:w-[90px]" />
                <Image src="/imgs/testimonial/Klorane.png" alt="Klorane" width={70} height={30} loading="lazy" className="object-contain w-[60px] md:w-[90px]" />
                <Image src="/imgs/testimonial/Furterer.png" alt="Furterer" width={70} height={30} loading="lazy" className="object-contain w-[60px] md:w-[90px] brightness-125 saturate-150" />
              </div>
            </div>
            <div data-aos="fade-left">
              <div className="border border-gray-200 rounded-2xl p-1.5 md:p-8 shadow-sm">
                <div className="flex justify-center max-md:gap-0.5 max-md:mb-2 gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 max-md:w-3.5 max-md:h-3.5 text-orange-500 fill-orange-500" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-center text-white max-md:text-xs text-base leading-relaxed max-md:mb-3 mb-6">
                  Thanks to Crescentic Digital&apos;s efforts, the client has grown and maintained
                  a high-converting eight-figure DTC and B2B e-commerce business with no meaningful
                  downtime over ten years. Crescentic Digital communicates clearly and is proactive.
                  The team&apos;s technical expertise is commendable.
                </p>
                <div className="flex flex-col items-center max-md:gap-1 gap-2">
                  <Image
                    src="/imgs/testimonial/JF.png"
                    alt="Jeffrey Petrosillo"
                    width={64}
                    height={64}
                    loading="lazy"
                    className="rounded-full object-cover max-md:w-10 max-md:h-10 w-16 h-16 border-2 border-gray-200"
                  />
                  <p className="max-md:text-xs font-bold text-white">Jeffrey Petrosillo</p>
                  <p className="max-md:text-xs text-sm text-white">CCO E-Commerce, Pierre Fabre</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <BlogCards />
      <Contactsec />
    </>
  );
}
