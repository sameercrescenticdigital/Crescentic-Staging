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
              RF Salon wanted an eCommerce platform made just for their business
              clients. They needed a system that allowed beauty salons and
              professionals to order in bulk easily. Their old setup wasn’t made
              for B2B needs, so they asked for a better solution that could
              handle big orders and special pricing.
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
              buy. This was important to make sure only real salon professionals
              could shop. On top of that, they wanted different price levels for
              different types of buyers. This meant giving better deals to loyal
              or high-volume customers.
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
    </>
  );
};

export default LongSection2;
