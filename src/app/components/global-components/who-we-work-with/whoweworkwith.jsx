import Image from "next/image";

// "Who We Work With" section: heading + intro on the left,
// a 2-column grid of bordered cards with an orange check on the right.
// Animates in on scroll (AOS).
const defaultItems = [
  "Growing brands with custom storefront or workflow needs",
  "Established retailers upgrading a current Shopify store",
  "Shopify Plus merchants with custom checkout or business rules",
  "Ecommerce teams linking Shopify with external tools",
  "Businesses planning a site move or a full store rebuild",
  "Service brands that want POD setup on their service based sites.",
];

const WhoWeWorkWith = ({
  heading = "Who We Work With for Shopify Development Services",
  paragraph = "In fact, we partner with ecommerce teams that need Shopify development services beyond basic theme settings and app setups, including:",
  items = defaultItems,
}) => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-[1280px] mx-auto px-4 flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">
        <div className="w-full lg:w-[36%]" data-aos="fade-right">
          <h2 className="text-3xl md:text-[40px] font-bold text-black mb-4 md:leading-[46px]">
            {heading}
          </h2>
          <p className="text-lg text-black">{paragraph}</p>
        </div>

        <div className="w-full lg:flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item, idx) => (
            <div
              key={item}
              className="flex items-start gap-3 border border-gray-500 rounded-xl px-3 py-3 hover:border-orange-600 transition duration-300"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <Image
                src="/imgs/icons/check-orange.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className="shrink-0 mt-1"
              />
              <p className="text-lg leading-snug text-black">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeWorkWith;
