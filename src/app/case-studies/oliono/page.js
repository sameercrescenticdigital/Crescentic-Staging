/* eslint-disable react/no-unescaped-entities */

import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: " OLIONO Website Drives Engagement for Events & Real Estate",
  description:
    "See how OLIONO’s modern website improved UX, boosted leads and simplified content updates with responsive design and a powerful custom CMS.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/oliono/",
  },
  keywords: [
    "OLIONO case study",
    "event management website",
    "real estate website",
    "custom CMS",
    "responsive web design",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Average session", target: 68, suffix: "+" },
    { label: "Monthly Inquiries", target: 30, suffix: "+" },
    { label: "Load Time", target: 2.5, suffix: "S" },
    { label: "Bounce Rate", target: 40, suffix: "%" },
    { label: "Boost Mobile Traffic", target: 75, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner
        title="Oliono"
        subtitle="Case Study"
        industry=" Industry: Event Management & Real Estate"
        description="Crafting a Custom Website for OLIONO to Power Event Management
                and Real Estate Services"
        imageSrc="/imgs/case-study/oliono-img.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <>
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="w-full text-black">
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Challenge
              </h2>

              {/* Paragraph */}
              <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
                OLIONO needed an attractive and trendy website that displayed
                both their real estate and event management businesses. They
                need it to be user-friendly, load quickly and look fantastic on
                all devices. The website has to leave an impact on users and win
                over new clients.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs4-img2.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="w-full h-auto object-cover rounded-xl mb-6"
              />

              {/* Paragraphs */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The website was also necessary to assist them in generating more
                leads. This need sites that direct users to the next step,
                robust call-to-action buttons and simple contact forms. OLIONO
                wanted consumers to be able to locate their services with ease,
                recognize their worth and feel comfortable approaching them.
              </p>
              <p className="text-base md:text-lg mb-10" data-aos="fade-up">
                Lastly, the website had to reflect OLIONO’s brand
                personality—modern, reliable, and creative. It had to showcase
                past events, property listings, and client success stories. This
                way, the site wouldn’t just be a digital brochure but a powerful
                marketing tool that helps grow the business every day.
              </p>

              {/* Two Column Images */}
              <div
                className="flex flex-col md:flex-row md:items-start gap-8"
                data-aos="fade-up"
              >
                <div className="md:w-1/2 w-full">
                  <Image
                    src="/imgs/case-study/cs4-img4.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full">
                  <Image
                    src="/imgs/case-study/cs4-img3.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
      <OrangeBar2 counters={customCounters} />
      <>
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="w-full text-center text-black">
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Solution
              </h2>

              {/* Paragraphs */}
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                Crescentic Digital built a fully custom website just for OLIONO.
                We created separate sections for their event services and real
                estate side, so visitors could easily explore both. Users found
                it easy to explore and comprehend OLIONO's whole variety of
                services because to the layout's simplicity and cleanliness.
              </p>
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                We guaranteed that the website functions flawlessly across PCs,
                tablets and phones. The design looks modern and loads fast.
                Clear call-to-action buttons were added across the site, helping
                visitors quickly get in touch, request services, or book
                appointments without confusion or delay.
              </p>
              <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
                To keep things simple for OLIONO, we built a custom content
                management system (CMS). This allows their team to easily update
                listings, add event photos, and post updates anytime—no
                technical skills needed. The site is now a strong tool for
                building trust, getting leads, and growing their brand online.
              </p>

              {/* Responsive Video Embed */}
              <div
                className="relative w-full pb-[56.25%] mb-8"
                data-aos="fade-up"
              >
                <video
                  controls
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                >
                  <source src="/videos/oliono.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Final Paragraph */}
              <p className="text-base md:text-lg mb-5" data-aos="fade-up">
                To support growth, we added lead capture forms and strong
                calls-to-action. The site’s navigation is simple and seamless,
                helping visitors move around without confusion. All these
                features were added to improve conversions, turning more
                visitors into leads. The final result is a powerful website that
                helps Personafyed grow faster.
              </p>
            </div>
          </div>
        </section>
      </>
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
