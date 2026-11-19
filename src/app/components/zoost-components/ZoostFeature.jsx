import Image from "next/image";

export default function ZoostFeature() {
  return (
    <section
      className="w-full bg-cover bg-center py-12"
      data-lazy-bg="/imgs/3d-bg.png"
      data-aos="fade-up"
      data-aos-duration="900"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-5 px-4">
        {/* Left: Bot */}
        <div
          className="flex-1 flex justify-center relative min-w-[220px]"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          <div className="relative flex flex-col items-center">
            <Image
              src="/imgs/services/zoost/zoost-bot.png"
              alt="Zoost AI Bot"
              width={1000}
              height={1000}
              className="z-10 w-[80%] h-auto object-contain"
              priority
            />
          </div>
        </div>
        {/* Right: Content */}
        <div
          className="flex-1 min-w-[300px] max-w-xl"
          data-aos="fade-left"
          data-aos-delay="400"
        >
          <h2 className="text-3xl font-bold mb-3">
            Why merchants choose{" "}
            <span className="align-middle">
              <Image
                src="/imgs/services/zoost/zoost-dark.svg"
                alt="Zoost AI Logo"
                width={110}
                height={38}
                className="inline w-[40%] max-w-[80%] object-contain"
              />
            </span>
          </h2>
          <p className="text-base text-gray-800 mb-2">
            Shoppers don’t wait, and abandoned carts don’t return. With Zoost AI
            Assistant, growth requires more than just another plugin. It’s the
            essential solution that drives sales and increases conversions.
          </p>
          <div className="font-semibold text-base mb-1">
            Zoost AI Assistant for E-commerce
          </div>
          <ul className="list-disc pl-5 text-gray-800 text-base space-y-2 mb-3">
            <li>
              Guides shoppers in real-time, boosting conversions and helping
              close more sales instantly.
            </li>
            <li>
              Smart upsells and bundles drive higher basket sizes, maximizing
              revenue from each shopper.
            </li>
            <li>
              Automates shipping, returns, and sizing inquiries, reducing
              support tickets and improving efficiency.
            </li>
            <li>
              Seamlessly integrates with Shopify, Adobe Commerce, BigCommerce,
              and WooCommerce for compatibility.
            </li>
          </ul>
          <div className="font-semibold text-base text-gray-900">
            It’s not a chatbot. It’s your best sales rep.
          </div>
        </div>
      </div>
    </section>
  );
}
