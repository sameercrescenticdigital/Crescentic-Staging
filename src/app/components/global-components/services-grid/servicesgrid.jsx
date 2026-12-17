import Image from "next/image";

// "Shopify Development Services" grid: heading + intro, then cards
// (icon in a soft orange box, title, text). Rows are centred, so a
// last row with fewer cards sits in the middle. Animates in on scroll (AOS).
const defaultServices = [
  {
    icon: "/imgs/services/shopify-icons/custom-themes.webp",
    title: "Custom Shopify themes",
    text: "First, we build a new Shopify theme or upgrade your current one. In addition, we shape layouts, sections, and content blocks around your products and brand.",
  },
  {
    icon: "/imgs/services/shopify-icons/speed-optimization.webp",
    title: "Shopify Speed Optimization",
    text: "In addition, we find what slows your storefront down and fix it. As a result, your theme code, images, and scripts load much faster.",
  },
  {
    icon: "/imgs/services/shopify-icons/integrations.webp",
    title: "Shopify Integrations",
    text: "Also, we link Shopify with the tools and systems your team relies on. First, we check your data and workflow needs before we map out the right sync setup.",
  },
  {
    icon: "/imgs/services/shopify-icons/support.webp",
    title: "Ongoing Shopify support",
    text: "Finally, you get help with bug fixes, new features, and platform updates after launch.",
  },
  {
    icon: "/imgs/services/shopify-icons/migration.webp",
    title: "Shopify Migration",
    text: "Meanwhile, we help you move to Shopify from another platform with a clear plan. Specifically, we cover store data, URLs, redirects, and launch checks.",
  },
  {
    icon: "/imgs/services/shopify-icons/headless.webp",
    title: "Headless Shopify Development",
    text: "Similarly, we build a custom storefront on Shopify’s commerce engine when your project needs a different front-end setup.",
  },
  {
    icon: "/imgs/services/shopify-icons/shopify-plus.webp",
    title: "Shopify Plus Development",
    text: "Furthermore, we extend Shopify Plus stores with custom tools and workflows. At the same time, we make sure everything fits platform and checkout rules.",
  },
  {
    icon: "/imgs/services/shopify-icons/custom-apps.webp",
    title: "Custom Shopify Apps",
    text: "Next, we build store-specific apps and tools for workflows that off-the-shelf apps cannot handle. For instance, this includes stock rules, buyer portals, and other daily tasks.",
  },
];

const ServicesGrid = ({
  heading = "Shopify Development Services",
  paragraph = "From a focused improvement to a larger build, we develop Shopify solutions around your requirements, existing systems, and plans for the store.",
  services = defaultServices,
  // Optional. "stacked" = 2 columns, icon on top of each card, and a card
  // can have several paragraphs via `paragraphs: [...]` (text or JSX).
  // Left out, the grid looks exactly as before.
  variant = "",
}) => {
  if (variant === "stacked") {
    return (
      <section className="bg-[#fdeee2] py-10 md:py-16">
        <div className="max-w-[1100px] mx-auto px-4">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl md:text-[40px] font-bold text-black max-w-3xl mx-auto leading-tight">
              {heading}
            </h2>
            {paragraph && (
              <p className="text-lg text-black max-w-3xl mx-auto mt-4">{paragraph}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((service, idx) => {
              const paras = service.paragraphs || (service.text ? [service.text] : []);
              return (
                <div
                  key={service.title}
                  className=" border border-[#e6cfbc] rounded-lg p-5 md:p-6 hover:border-orange-600 hover:shadow-md transition duration-300"
                  data-aos="fade-up"
                  data-aos-delay={(idx % 2) * 100}
                >
                  {service.icon && (
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#FFF9F5] mb-4">
                      <Image
                        src={service.icon}
                        alt={`${service.title} icon`}
                        width={38}
                        height={38}
                        className="w-9 h-9 object-contain"
                      />
                    </div>
                  )}
                  <h3 className="text-lg md:text-xl font-semibold text-black mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <div className="space-y-3 text-base leading-snug text-black [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-orange-600">
                    {paras.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#fdeee2] py-10 md:py-16">
      <div className="max-w-[1320px] mx-auto px-4">
        <div className="text-center mb-10" data-aos="fade-up">
          <h2 className="text-3xl md:text-[40px] font-bold text-black mb-4 max-w-[1000px] mx-auto md:leading-[2.7rem]">
            {heading}
          </h2>
          <p className="text-lg text-black max-w-3xl mx-auto">{paragraph}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className="w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] flex items-start gap-4 bg-transparent border border-black rounded-xl p-5 hover:border-orange-600 hover:shadow-md transition duration-300"
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 100}
            >
              <div className="shrink-0 flex items-center justify-center w-14 h-14 rounded-lg bg-[#FFF9F5]">
                <Image
                  src={service.icon}
                  alt={`${service.title} icon`}
                  width={36}
                  height={36}
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black mb-1">
                  {service.title}
                </h3>
                <p className="text-lg leading-snug text-black">{service.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
