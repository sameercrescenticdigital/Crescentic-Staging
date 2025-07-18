"use client";

import Image from "next/image";
import React from "react";

const LongSection2 = () => {
  return (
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
              OLIONO needed an attractive and trendy website that displayed both
              their real estate and event management businesses. They need it to
              be user-friendly, load quickly and look fantastic on all devices.
              The website has to leave an impact on users and win over new
              clients.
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
              leads. This need sites that direct users to the next step, robust
              call-to-action buttons and simple contact forms. OLIONO wanted
              consumers to be able to locate their services with ease, recognize
              their worth and feel comfortable approaching them.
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
  );
};

export default LongSection2;
