import Image from "next/image";

// Trust badges row + "When off-the-shelf Shopify isn't enough" block:
// heading and intro on the left, 3 problem cards on the right.
// Animates in on scroll (AOS).
//
// Optional (off by default, so existing pages look the same):
//   paddingTop    – space above the section, e.g. "48px" or "3rem"
//   paddingBottom – space below the section, e.g. "48px"
//   Each one, when set, is used on every screen size instead of the
//   default responsive spacing on that side.
//   badgeFontSize – badge label size, e.g. "18px" or "1.25rem" (default 16px)
//   badgeIconSize – badge icon size in px, e.g. 40 (default 30 x 34)
const defaultBadges = [
  { icon: "/imgs/services/shopify-icons/badge-shopify-expert.svg", label: "Shopify Expert" },
  { icon: "/imgs/services/shopify-icons/badge-custom-development.webp", label: "Custom Development" },
  { icon: "/imgs/services/shopify-icons/badge-reliable-secure.webp", label: "Reliable & Secure" },
  { icon: "/imgs/services/shopify-icons/badge-long-term-support.webp", label: "Long-Term support" },
];

const defaultCards = [
  {
    icon: "/imgs/services/shopify-icons/manual-work.webp",
    title: "A workflow takes too much manual work:",
    text: "First, we cut out repeat steps in tasks like stock transfers, restocks, or order handling.",
  },
  {
    icon: "/imgs/services/shopify-icons/feature-gap.webp",
    title: "Your store needs a feature standard apps don’t cover:",
    text: "Second, we add custom tools for your products, buyers, checkout, or business rules.",
  },
  {
    icon: "/imgs/services/shopify-icons/hard-to-manage.webp",
    title: "Your storefront is hard to manage or grow:",
    text: "As you grow, performance, operations and platform limitations can get in the way",
  },
];

const WhyCustom = ({
  trustText = "Trusted Shopify development partner for growing eCommerce brands",
  badges = defaultBadges,
  heading = "When off-the-shelf Shopify isn’t enough",
  paragraph = "Shopify is powerful out of the box, but growing businesses often run into limitations that hold them back.",
  cards = defaultCards,
  paddingTop = "",
  paddingBottom = "",
  badgeFontSize = "",
  badgeIconSize = 0,
}) => {
  const equalBadges = cards.length === 0 && !trustText;
  const sectionStyle = {};
  if (paddingTop) sectionStyle.paddingTop = paddingTop;
  if (paddingBottom) sectionStyle.paddingBottom = paddingBottom;

  return (
    <section
      className="bg-white pt-12 pb-8 md:pb-0 md:py-8"
      style={paddingTop || paddingBottom ? sectionStyle : undefined}
    >
      <div className="max-w-[1320px] mx-auto px-4">
        {/* Trust badges */}
        {/* No cards and no trust text: badges fill the row in equal columns */}
        <div className={`${equalBadges ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "flex flex-wrap justify-center lg:justify-start"} gap-3 ${cards.length > 0 ? "mb-12" : "mb-0"}`}>
          {
            trustText &&
            <div
              className="bg-[#fdeee2] rounded-full px-[20px] py-[11px] text-base text-black max-w-[390px] leading-snug md:text-[18px]"
              data-aos="fade-up"
            >
              {trustText}
            </div>
          }

          {badges.map((badge, idx) => (
            <div
              key={badge.label}
              className={`flex items-center gap-3 bg-[#fdeee2] rounded-full px-5 py-3 text-base text-black ${equalBadges ? "justify-center py-6" : ""}`}
              style={badgeFontSize ? { fontSize: badgeFontSize } : undefined}
              data-aos="fade-up"
              data-aos-delay={(idx + 1) * 100}
            >
              <Image
                src={badge.icon}
                alt={`${badge.label} icon`}
                width={badgeIconSize || 34}
                height={badgeIconSize || 34}
                className={`${badgeIconSize ? "shrink-0" : "w-[30px] h-[34px]"} object-contain`}
                style={badgeIconSize ? { width: badgeIconSize, height: badgeIconSize } : undefined}
              />
              <span>{badge.label}</span>
            </div>
          ))}
        </div>

        {/* Heading + problem cards */}
        {
          cards.length > 0 && <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="w-full lg:w-[32%]" data-aos="fade-right">
              <h2 className="text-3xl md:text-[40px] font-bold text-black mb-4">
                {heading}
              </h2>
              <p className="text-lg text-black">{paragraph}</p>
            </div>

            <div className="w-full lg:flex-1 grid grid-cols-1 md:grid-cols-3 gap-5">
              {cards.map((card, idx) => (
                <div
                  key={card.title}
                  className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:border-orange-600 hover:shadow-md transition duration-300"
                  data-aos="fade-up"
                  data-aos-delay={idx * 150}
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#fdeee2] mb-4">
                    <Image
                      src={card.icon}
                      alt={`${card.title} icon`}
                      width={30}
                      height={30}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-black mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[16px] leading-snug text-black">{card.text}</p>
                </div>
              ))}
            </div>
          </div>

        }

      </div>
    </section>
  );
};

export default WhyCustom;
