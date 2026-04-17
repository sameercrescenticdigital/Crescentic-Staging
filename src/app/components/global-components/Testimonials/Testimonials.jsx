"use client";

import Image from "next/image";

const Testimonials = ({
  bgColor = "bg-black",
  textColor = "text-white",
  imgSrc, // 👈 new prop
}) => {
  return (
    <section className={`${bgColor} ${textColor} py-20`}>
      <div className="max-w-5xl mx-auto px-4 text-center">

        {/* Small Heading */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <Image
            src="/imgs/testimonial/dot-bullet.png"
            alt="icon"
            width={8}
            height={8}
          />
          <p className="text-2xl opacity-100">
            What Our Clients Say
          </p>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-12">
          Client Success Is Our Greatest Reward
        </h2>

        {/* Dynamic Image */}
        <div className="flex justify-center">
          <Image
            src={imgSrc} // 👈 dynamic here
            alt="testimonial"
            width={700}
            height={400}
            className="rounded-2xl object-contain"
            priority
          />
        </div>

      </div>
    </section>
  );
};

export default Testimonials;