"use client";
import Image from "next/image";

const AboutCards = () => {
  return (
    <section
      className="body-font bg-white bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: "url('/imgs/stage-bg.png')" }}
    >
      <div className="container px-5 py-24 mx-auto">
        <div data-aos="fade-up" data-aos-duration="3000">
          <h2 className="text-3xl text-center mb-10 md:text-5xl font-bold text-white">
            Propelling Business to Success with Futuristic Solutions
          </h2>
          <p className="text-lg text-center mb-14 text-white">
            We assist businesses advancing professionally by constructing
            innovative and smart solutions that are effective in real life at
            Crescentic Digital. It is important to us how your business grows
            rather than what simply meets industry expectations. Every step we
            take, from building robust digital platforms to running
            result-oriented campaigns, is focused on your objectives. Our team
            conducts purposeful delivery after listening and planning carefully.
            Custom-fit strategies assist every size company no matter the
            industry since we understand no two businesses are the same. We
            offer speed, flexibility, simplicity and easy management unlike
            other competitors making staying ahead of the curve effortless
            without overwhelming systems. At any stage, be it starting or
            scaling up, we ensure a robust digital framework for every business
            around complex roads ahead with continuous change readiness.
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
