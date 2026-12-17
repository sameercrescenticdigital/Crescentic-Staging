import Image from "next/image";

// "What we build" section: one bordered box with a heading and a
// 2-column grid of cards (icon in a soft orange box, title, text).
// Animates in on scroll (AOS).
const defaultItems = [
  {
    icon: "/imgs/services/shopify-icons/b2b-wholesale.webp",
    title: "Wholesale Accounts, Catalogs, and Pricing",
    text: "Buyers sign in to see the goods and prices in their deal. For example, say you sell by the case. We set the minimum order and pack size so buyers add the right count. In addition, we set up the exact payment terms you agreed on.",
  },
  {
    icon: "/imgs/services/shopify-icons/b2b-buyer-portals.webp",
    title: "Buyer portals and fast Reorders",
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

// Optional (off by default, so existing pages look the same):
//   numbered      – show "01", "02"... in the orange box instead of an icon
//   bgColor       – fill the outer box with this colour (e.g. "#FFF0E4");
//                   the outer border is removed, cards get a soft tan
//                   border and the number/icon box turns white
//   centerHeading – centre the heading
//   fullWidth     – with `bgColor`: the colour fills the whole page width
//                   instead of a rounded box
const WhatWeBuild = ({
  heading = "What We Build For Shopify B2B Stores",
  items = defaultItems,
  numbered = false,
  bgColor = "",
  centerHeading = false,
  fullWidth = false,
  paragraph = "",
}) => {
  const fill = Boolean(bgColor && fullWidth); // colour on the whole section
  return (
    <section
      className={fill ? "py-12 md:py-16  px-4" : "bg-white py-10 pb-0  px-4"}
      style={fill ? { backgroundColor: bgColor } : undefined}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={
            fill
              ? ""
              : `rounded-xl p-6 md:p-10 ${bgColor ? "" : "border border-gray-300"}`
          }
          style={bgColor && !fill ? { backgroundColor: bgColor } : undefined}
        >
          <h2
            className={`text-3xl md:text-[40px] font-bold text-black mb-8 ${centerHeading ? "text-center" : ""}`}
            data-aos="fade-up"
          >
            {heading}
          </h2>
          {paragraph && (
            <p className="text-lg leading-snug text-black mb-8 text-center max-w-[900px] mx-auto" data-aos="fade-up">
              {paragraph}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {items.map((item, idx) => (
              <div
                key={item.title}
                className={`border ${bgColor ? "border-[#D9C3B2]" : "border-gray-300"} rounded-xl p-5 md:p-6 hover:border-orange-600 hover:shadow-md transition duration-300`}
                data-aos="fade-up"
                data-aos-delay={(idx % 2) * 150}
              >
                <div className={`flex items-center justify-center w-14 h-14 rounded-lg ${bgColor ? "bg-white" : "bg-[#fde3cf]"} mb-4`}>
                  {numbered ? (
                    <span className="text-2xl md:text-[30px] font-bold text-orange-600">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  ) : (
                    <Image
                      src={item.icon}
                      alt={`${item.title} icon`}
                      width={36}
                      height={36}
                    />
                  )}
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
