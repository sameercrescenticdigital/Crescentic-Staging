import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import Image from "next/image";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: "R&F Salon Scales B2B Sales with Custom Magento Store",
  description:
    "Discover how R&F Salon streamlined bulk orders and tiered pricing using Magento, building a secure, scalable B2B platform for beauty professionals.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/rfsalon/",
  },
  keywords: [
    "RF Salon case study",
    "Magento B2B store",
    "beauty supply eCommerce",
    "bulk ordering system",
    "tiered pricing",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Faster Bulk Checkout", target: 3, suffix: "x" },
    { label: "Reduction Processing Time ", target: 40, suffix: "%" },
    { label: "Satisfaction Rating", target: 4.7 },
    { label: "Verified B2B Accounts", target: 50, suffix: "+" },
    { label: "Clients Reorder Tool", target: 70, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner
        title="RF Salon"
        subtitle="Case Study"
        industry="Industry: Beauty & Personal Care – B2B Salon Product
                Distribution"
        description="Developing a Scalable B2B Magento eCommerce Platform for RF
                Salon Professional Beauty Supply Business"
        imageSrc="/imgs/case-study/R-F-Salons-img.png"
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
                RF Salon wanted an eCommerce platform made just for their
                business clients. They needed a system that allowed beauty
                salons and professionals to order in bulk easily. Their old
                setup wasn’t made for B2B needs, so they asked for a better
                solution that could handle big orders and special pricing.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs6-img1.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                They also needed a way to approve new users before letting them
                buy. This was important to make sure only real salon
                professionals could shop. On top of that, they wanted different
                price levels for different types of buyers. This meant giving
                better deals to loyal or high-volume customers.
              </p>

              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-10" data-aos="fade-up">
                Lastly, RF Salon wanted a backend system that could grow with
                their business. It had to manage a lot of inventory and many
                orders at once. Even at peak hours, everything has to function
                perfectly. They requested a unique, user-friendly solution that
                would accelerate their progress without limiting it.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs6-img2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs6-img3.png"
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
                Crescentic Digital built a powerful eCommerce store using
                Magento, made just for RF Salon B2B needs. It included features
                designed to help salon owners, wholesalers, and distributors
                shop with ease. The platform was fully customized to handle
                large orders, special pricing, and smooth shopping experiences
                for professional buyers.
              </p>

              {/* Paragraph 2 */}
              <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
                One major upgrade was adding tiered pricing based on each
                buyer’s role. Whether they were a small salon or a big
                distributor, they could see prices made just for them. This
                helped RF Salon build stronger relationships by offering better
                deals to high-volume clients and repeat customers without manual
                price changes.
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
                  <source src="/videos/R-F-Salons.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-5" data-aos="fade-up">
                The platform also included tools for fast bulk ordering and easy
                repeat purchases. New business clients had to go through a
                simple approval process before buying, keeping the store private
                and secure. All features worked together to give RF Salon a
                smooth, scalable system that was ready for future growth.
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
