import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: " AveneDerm Scales B2B Skincare Sales with Magento",
  description:
    "Learn how AveneDerm built a secure Magento store for clinics and pharmacies, enabling role-based pricing, real-time stock and fast bulk ordering.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/avenederm/",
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
                alt="Hero Image"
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
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs7-img3.png"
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
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                >
                  <source src="/videos/Avene-derms.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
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
      <TestimonialCarousel bgColor="bg-black" textColor="text-white" />
      <BlogCards />
      <Contactsec />
    </>
  );
}
