"use client";
import Image from "next/image";
import { preload } from "react-dom";

const AboutCards = () => {
  // Preload the section background (moved here from the root layout)
  preload("/imgs/stage-bg.png", { as: "image" });

  return (
    <section
      className="body-font bg-white bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: "url('/imgs/stage-bg.png')" }}
    >
      <div className="container px-5 py-24 mx-auto">
        <div data-aos="fade-up" data-aos-duration="3000">
          <h2 className="text-3xl text-center mb-10 md:text-5xl font-bold text-white">
            Our Story: Turning Bold Ideas into Lasting Digital Impact
          </h2>
          <p className="text-lg text-center mb-14 text-white">
            Driven by a bold vision over 12 years ago, Crescentic Digital has
            grown into a trusted partner in digital growth, combining strategy,
            creativity and technology to deliver real-world results, flexible
            systems and custom-fit strategies that simplify growth and keep you
            ahead of change.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-center justify-center">
          {/* Card 1 */}
          <div className="flex justify-center" data-aos="zoom-in-right">
            <Image
              src="/imgs/curve-1.png"
              alt="Curve 1"
              width={300}
              height={300}
              className="object-contain w-full h-auto"
            />
          </div>

          {/* Card 2 */}
          <div className="flex justify-center" data-aos="flip-up">
            <Image
              src="/imgs/curve-2.png"
              alt="Curve 2"
              width={300}
              height={300}
              className="object-contain w-full h-auto"
            />
          </div>

          {/* Card 3 */}
          <div className="flex justify-center" data-aos="zoom-in-left">
            <Image
              src="/imgs/curve-3.png"
              alt="Curve 3"
              width={300}
              height={300}
              className="object-contain w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCards;
