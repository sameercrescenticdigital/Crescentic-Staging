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

            {/* Paragraph 1 */}
            <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
              AveneDerm wanted an eCommerce platform made just for
              dermatologists, pharmacies, and skincare clinics. They needed a
              system that could handle special business-to-business needs. This
              included things like giving different users the right access,
              showing prices based on customer levels, and making it easy to
              order in large amounts.
            </p>

            {/* Image 1 */}
            <Image
              src="/imgs/case-study/cs7-img1.png"
              width={1300}
              height={900}
              alt="Hero Image"
              data-aos="fade-up"
              className="object-cover rounded-xl mb-6"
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
              smoothly without confusion, helping them focus on their core work
              while using the platform confidently.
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
    </>
  );
};

export default LongSection2;
