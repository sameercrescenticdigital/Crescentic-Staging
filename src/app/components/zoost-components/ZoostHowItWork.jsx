import Image from "next/image";

export default function ZoostHowItWorks() {
  return (
    <section
      className="w-full relative py-12 px-4 overflow-hidden"
      data-aos="fade-up"
      data-aos-duration="900"
    >
      {/* Background gradient image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/imgs/services/zoost/banner.png"
          alt="Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <h2
          className="text-3xl font-bold text-white text-center mb-3 flex items-center justify-center gap-2"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          How{" "}
          <span className=" align-middle">
            <Image
              src="/imgs/services/zoost/zoost-logo-white.png"
              alt="Zoost AI Logo"
              width={110}
              height={38}
              className="inline w-[100%] object-contain"
            />
          </span>
          Works!
        </h2>
        {/* Subheading */}
        <p
          className="text-base md:text-lg text-white/90 text-center max-w-2xl mb-10"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Zoost AI sales assistant empowers shoppers with instant answers, assistant services for personalized recommendations, and seamless checkout, making their journey from browsing to buying effortless and efficient.
        </p>
        {/* Three Points */}
        <div
          className="flex flex-col md:flex-row justify-center items-center gap-10 w-full mb-8"
        >
          {/* Ask */}
          <div
            className="flex flex-col items-center text-center flex-1 max-w-sm"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="w-32 h-32 mb-3 relative">
              <Image
                src="/imgs/services/zoost/ask.png"
                alt="Ask"
                fill
                className="object-contain"
              />
            </div>
            <div className="text-white font-bold text-xl mb-1">Ask</div>
            <div className="text-white/80 text-base">Customers type questions in their own words.</div>
          </div>
          {/* Guide */}
          <div
            className="flex flex-col items-center text-center flex-1 max-w-sm"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div className="w-32 h-32 mb-3 relative">
              <Image
                src="/imgs/services/zoost/guide.png"
                alt="Guide"
                fill
                className="object-contain"
              />
            </div>
            <div className="text-white font-bold text-xl mb-1">Guide</div>
            <div className="text-white/80 text-base">Zoost recommends, compares, and reassures.</div>
          </div>
          {/* Sell */}
          <div
            className="flex flex-col items-center text-center flex-1 max-w-sm"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <div className="w-32 h-32 mb-3 relative">
              <Image
                src="/imgs/services/zoost/sell.png"
                alt="Sell"
                fill
                className="object-contain"
              />
            </div>
            <div className="text-white font-bold text-xl mb-1">Sell</div>
            <div className="text-white/80 text-base">Direct add-to-cart and smooth checkout.</div>
          </div>
        </div>
        {/* Button */}
        <p
          className="mt-2 px-9 py-2 rounded-full font-semibold text-white text-base bg-gradient-to-r from-[#00FCF4] to-[#7721C0]  hover:from-[#7721C0] hover:to-[#00FCF4] focus:outline-none transition-all duration-2000 shadow-lg cursor-none"
          data-aos="zoom-in"
          data-aos-delay="600"
        >
          That’s it. From doubt → decision → done.
        </p>
      </div>
    </section>
  );
}