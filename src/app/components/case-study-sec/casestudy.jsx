"use client";
import Image from "next/image";
import Link from "next/link";

export default function CaseStudyBanner() {
  return (
    <section
      className="bg-black py-20"
      style={{
        backgroundImage: "url('/imgs/bg-dot.png')",
      }}
    >
      <h2
        className="text-3xl md:text-5xl font-bold text-white mb-20 text-center"
        data-aos="zoom-in"
      >
        Our Digital Transformation Success Stories
      </h2>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Case Study 1 */}
        <div data-aos="zoom-in-down">
          <Image
            width={1000}
            height={1000}
            alt="E-skills Academy"
            src="/imgs/case-study/cs5-img1.png"
            className="w-full h-auto mb-4 rounded-lg"
          />
          <div className="flex items-center justify-between">
            <h4 className="text-white text-2xl md:text-3xl font-semibold mt-2">
              PitStopArabia’s
            </h4>
            <div>
              <Link
                // target="_blank"
                // rel="noopener noreferrer"
                href="/case-studies/Eskills-academy"
                className="inline-block bg-transparent border text-white px-5 py-2 rounded-full font-medium hover:bg-white hover:text-orange-600 transition"
              >
                View Case Study
              </Link>
            </div>
          </div>
        </div>

        {/* Case Study 2 */}
        <div data-aos="zoom-in-up">
          <Image
            width={1000}
            height={1000}
            alt="Personafyed"
            src="/imgs/case-study/cs7-img1.png"
            className="w-full h-auto mb-4 rounded-lg mt-10"
          />
          <div className="flex items-center justify-between">
            <h4 className="text-white text-2xl md:text-3xl font-semibold mt-2">
              AveneDerm’s
            </h4>
            <div>
              <Link
                // target="_blank"
                // rel="noopener noreferrer"
                href="/case-studies/personafyed"
                className="inline-block bg-transparent border text-white px-5 py-2 rounded-full font-medium hover:bg-white hover:text-orange-600 transition"
              >
                View Case Study
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
