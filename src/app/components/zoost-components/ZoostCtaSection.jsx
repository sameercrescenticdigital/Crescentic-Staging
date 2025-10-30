"use client";
import Image from "next/image";
import Link from "next/link";
import "./zoost.css"; // import the custom CSS file

export default function ZoostCtaSection() {
  return (
    <section
      className="w-full py-16 px-6 relative overflow-hidden"
      data-aos="fade-up"
      data-aos-duration="900"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/imgs/services/zoost/zoost-bar-bg.png"
          alt="Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left Text */}
        <div
          className="flex-1 text-center md:text-left"
          data-aos="fade-right"
          data-aos-delay="100"
        >
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
            Ready to Sell Smarter?
          </h2>
          <p className="text-white/80 text-base md:text-lg leading-snug">
            Other tools track.<br />
            Other tools analyze.<br />
            <span className="font-bold text-white">Zoost sells</span>
          </p>
        </div>

        {/* Center Icon */}
        <div
          className="hidden lg:flex flex-1 justify-center"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <div className="relative w-[80px] h-[120px]">
            <Image
              src="/imgs/services/zoost/bolt.png"
              alt="Bolt"
              fill
              className="object-contain absolute w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Right Buttons */}
        <div
          className="zoost-buttons flex-1 flex flex-col sm:flex-row items-center justify-center md:justify-end gap-4"
          data-aos="fade-left"
          data-aos-delay="300"
        >
          <Link href="/contact#contact-section" className="btn-gradient">Book Demo</Link>
          <Link href="/contact#contact-section" className="btn-outline">Get Started</Link>
        </div>
      </div>
    </section>
  );
}
