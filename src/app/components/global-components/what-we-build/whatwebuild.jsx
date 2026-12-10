import Image from "next/image";

// "What we build" section: one bordered box with a heading and a
// 2-column grid of cards (icon in a soft orange box, title, text).
// Animates in on scroll (AOS).
const defaultItems = [
  {
    icon: "/imgs/services/shopify-icons/b2b-wholesale.webp",
    title: "Wholesale accounts, catalogs, and pricing",
    text: "Buyers sign in to see the goods and prices in their deal. For example, say you sell by the case. We set the minimum order and pack size so buyers add the right count. In addition, we set up the exact payment terms you agreed on.",
  },
  {
    icon: "/imgs/services/shopify-icons/b2b-buyer-portals.webp",
    title: "Buyer portals and fast reorders",
    text: "Some buyers browse your catalog to see what is new. However, others already know the SKUs they need. For them, we add a quick order form to type items in fast. Furthermore, they can open a past order and buy those items again in one click.",
  },
  {
    icon: "/imgs/services/shopify-icons/b2b-and-retail.webp",
    title: "Shopify B2B and retail in one store",
    text: "Do you sell to both shops and the public? We can give trade buyers their own buying flow inside your main Shopify store. On the other hand, if wholesale has its own brand, catalog, or team, we can build a separate store too.",
  },
  {
    icon: "/imgs/services/shopify-icons/b2b-erp-sync.webp",
    title: "ERP and stock sync",
    text: "We link Shopify to the tools you use to track stock and ship orders. First, we map out where each record lives. For example, your ERP can track stock while Shopify takes the order. Then, we build and test how data flows between both tools.",
  },
];

const WhatWeBuild = ({
  heading = "What we build for Shopify B2B stores",
  items = defaultItems,
}) => {
  return (
    <section className="bg-white py-16 pb-0">
      <div className="max-w-7xl mx-auto px-4">
        <div className="border border-gray-300 rounded-xl p-6 md:p-10">
          <h2
            className="text-3xl md:text-4xl font-bold text-black mb-8"
            data-aos="fade-up"
          >
            {heading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {items.map((item, idx) => (
              <div
                key={item.title}
                className="border border-gray-300 rounded-xl p-5 md:p-6 hover:border-orange-600 hover:shadow-md transition duration-300"
                data-aos="fade-up"
                data-aos-delay={(idx % 2) * 150}
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-[#fde3cf] mb-4">
                  <Image
                    src={item.icon}
                    alt=""
                    width={36}
                    height={36}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-xl font-semibold text-black mb-2">
                  {item.title}
                </h3>
                <p className="text-lg leading-snug text-black">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuild;
