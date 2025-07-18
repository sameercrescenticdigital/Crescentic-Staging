"use client";

import Image from "next/image";
import React from "react";

const CenterSection3 = () => {
  return (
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
              helping visitors move around without confusion. All these features
              were added to improve conversions, turning more visitors into
              leads. The final result is a powerful website that helps
              Personafyed grow faster.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CenterSection3;
