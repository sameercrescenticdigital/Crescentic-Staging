import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import Image from "next/image";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: "Personafyed Event Tech Website Boosts UX and Leads",
  description:
    "Discover how Personafyed’s custom site improved engagement, speed and conversions with interactive design and strong B2B and B2C lead tools.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/personafyed/",
  },
  keywords: [
    "Personafyed case study",
    "event technology website",
    "custom website design",
    "B2B lead generation",
    "B2C engagement",
  ],
};

export default function CasestudyPage() {
  return (
    <>
      <HeroCaseBanner
        title="Personafyed"
        subtitle="Case Study"
        industry="Industry: Event Technology / SaaS"
        description="Building a High-Performance Custom Website for Personafyed’s
                Event Tech Platform."
        imageSrc="/imgs/case-study/personafyed-img.png"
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
                Personafyed wanted a new website that looked modern and worked
                fast. Their old site couldn’t keep up with their event
                technology services. They needed a custom design to show off
                what their tools could do. The goal was to make a strong first
                impression for both businesses and customers.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs3-img1.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="w-full h-auto object-cover rounded-xl mb-6"
              />

              {/* Paragraphs */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                We built a high-performance website that fit Personafyed’s brand
                and needs. The new site highlights all key product features with
                clean visuals and easy navigation. We also added lead generation
                tools like contact forms and CTAs. These help turn visitors into
                leads and support their marketing and sales efforts.
              </p>
              <p className="text-base md:text-lg mb-10" data-aos="fade-up">
                Now, Personafyed’s website clearly shows the value of their
                services to both B2B and B2C users. It explains how their tools
                work and why they matter. The site loads quickly, looks great on
                all devices, and brings in more leads. It’s a strong digital
                foundation for their growing business.
              </p>

              {/* Two Column Images */}
              <div
                className="flex flex-col md:flex-row md:items-start gap-8"
                data-aos="fade-up"
              >
                <div className="md:w-1/2 w-full">
                  <Image
                    src="/imgs/case-study/cs3-img2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full">
                  <Image
                    src="/imgs/case-study/cs3-img3.png"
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
      <OrangeBar2 />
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
                Crescentic Digital created a custom website for Personafyed,
                starting from scratch. We ensured that the design aligned with
                their company goals and identity. The website was designed to be
                quick, clean and up to date. Everything was planned carefully to
                help Personafyed stand out in the competitive event technology
                space.
              </p>
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                The website functions well on PCs, tablets and smartphones since
                it was totally responsive. Whatever device visitors use, their
                experience is smooth. To increase user engagement and help users
                discover what they need quickly, we developed different sections
                and smart designs.
              </p>
              <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
                We used animated UI elements and interactive content to make the
                site feel alive. These features help explain Personafyed’s
                services in a fun, easy way. Visitors can explore and learn more
                without feeling bored. This interactive approach also helps keep
                users interested and leads them to take action.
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
                  <source src="/videos/personafyed.mp4" type="video/mp4" />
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
