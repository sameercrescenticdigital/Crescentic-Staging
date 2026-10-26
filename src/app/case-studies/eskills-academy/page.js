import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import Image from "next/image";
import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";

export const metadata = {
  title: "  Eskills Academy Scales E-Learning with Fast, Secure Platform",
  description:
    " Discover how Eskills Academy launched a fast, secure website with lifetime course access, global enrollment and seamless video learning for all devices.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/eskills-academy",
  },
  keywords: [
    "Eskills Academy case study",
    "e-learning platform",
    "online course website",
    "global course access",
    "secure video learning",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "User Rating", target: 4.8 },
    { label: "Course Enroll", target: 60, suffix: "%" },
    { label: "Page load", target: 2, suffix: "S" },
    { label: "Improve Traffic", target: 70, suffix: "%" },
    { label: "User Retention", target: 50, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner />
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
                Eskills Academy required a powerful, user-friendly website which
                could accommodate the teaching of courses in IT, cybersecurity,
                and data science. The system had to handle thousands of users
                seamlessly, providing easy registrations and managing heavy
                traffic with minimal issues. Moreover, it had to offer lifetime
                access across the globe to all learners.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs2-img1.png"
                width={1300}
                data-aos="fade-up"
                height={900}
                alt="Hero Image"
                className="w-full object-cover rounded-xl mb-6"
              />

              {/* Paragraph */}
              <p className="text-base md:text-lg mb-10" data-aos="fade-up">
                To respond to these requirements we constructed a site that is
                visually appealing with an orderly layout and uncomplicated
                design while also being fast and responsive. The site also
                features secure logins, easy enrolment, and seamless video
                streaming. A performance check was made to the platform by
                testing with a large number of users. Balance was maintained
                under strain. Now students are able to learn at their most
                convenient time, from anywhere in the world, without any
                interruptions or hold-ups.
              </p>

              {/* Two Column Row */}
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                {/* Left Column (List) */}
                <div
                  className="md:w-1/2 w-full bg-gray-100 p-6 rounded-xl"
                  data-aos="fade-up"
                >
                  <h3 className="text-2xl font-semibold mb-4">
                    Key Issues to be Monitored:
                  </h3>
                  <ul className="list-disc list-outside pl-5 space-y-3 text-base md:text-lg">
                    <li>
                      Website functionality at peak traffic times to prevent
                      slow response time or system crashes.
                    </li>
                    <li>
                      Protection of sensitive data such as username, passwords,
                      and payment details.
                    </li>
                    <li>
                      Maintenance free count of registration for all users.
                    </li>
                    <li>
                      Running a video on any device with no glitches, playback
                      overlays and delays and top-tier clarity.
                    </li>
                    <li>No expiry dates on online content access.</li>
                    <li>
                      Ability of the site to function on mobile as well as on
                      various browsers, monitors, and smartphones of different
                      dimensions.
                    </li>
                  </ul>
                </div>

                {/* Right Column (Image) */}
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs2-img2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="h object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
      <OrangeBar2 counters={customCounters} />
      <>
        <section className="bg-white py-20 pb-4">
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
                We built a comprehensive and intuitive course catalog, with
                every course having a descriptive landing page. Visitors have
                access to information about course topics, duration, benefits,
                and instructor author bio prior to enrollment. This enables
                learners to make informed decisions that best fits their skill
                level and aspirations.
              </p>
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                Streamlined enrollment means we integrate multiple online
                payment methods learners trust. Payments can be made with either
                a credit card or through a digital wallet of their choice. All
                transactions are handled in a fast and secure manner, allowing
                learners to concentrate on their studies instead of payment
                concerns.
              </p>
              <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
                Every learner has access to their unique dashboard from where
                they can monitor and manage their courses. Learners can view
                completed lessons, gauge upcoming modules and revisit previously
                covered materials. This assists them in being organized, driven
                and fully in control of their entire learning experience.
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
                  <source
                    src="/videos/Eskills-casestudy.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Final Paragraph */}
              <p className="text-base md:text-lg mb-5" data-aos="fade-up">
                We constructed the site to manage high volumes of traffic
                without compromising speed. The website runs smoothly regardless
                of whether there are 10 or 10,000 students online. With lifetime
                access incorporated, students can return whenever they wish to
                refresh their knowledge, which positions Eskills Academy as a
                long-term educational partner.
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
