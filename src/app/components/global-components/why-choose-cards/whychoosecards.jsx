import Image from "next/image";
import Link from "next/link";

// "Why Choose Crescentic Digital As Your AI SEO Agency?" section:
// dark brown gradient background, centred white heading, a row of 3
// outlined cards (orange icon box, title, paragraphs) and an orange button.
//
// All text can be changed through props; the defaults are the
// AI SEO services page content.
//
// Icons: each card's `icon` sits on a small white rounded box.

const defaultCards = [
  {
    icon: "/imgs/services/ai-seo-services/why-seo-development.webp",
    title: "SEO And Development Under One Team",
    paragraphs: [
      "Technical SEO often needs changes to code, page templates or site structure.",
      "Our team combines SEO planning with development experience across Shopify, Magento and WordPress. We can help your team move from finding issues to fixing them.",
    ],
  },
  {
    icon: "/imgs/services/ai-seo-services/why-ecommerce-experience.webp",
    title: "Experience With Ecommerce Businesses",
    paragraphs: [
      "Our ecommerce development and conversion work includes brands such as Avène USA, Klorane USA and Temptu.",
      "We bring that experience to projects with large catalogs and complex buying journeys.",
    ],
  },
  {
    icon: "/imgs/services/ai-seo-services/why-clear-reporting.webp",
    title: "Clear Deliverables And Reporting",
    paragraphs: [
      "You should know what your agency is working on.",
      "We share the work completed, what we learned and what we recommend next. Your team can follow progress throughout the project.",
    ],
  },
];

const defaultGradient = "linear-gradient(110deg, #0d0703 0%, #241107 45%, #6a3208 100%)";

const WhyChooseCards = ({
  heading = "Why Choose Crescentic Digital As Your AI SEO Agency?",
  cards = defaultCards,
  buttonText = "Explore Our Ecommerce Services",
  buttonLink = "/services/ecommerce-web-development",
  gradient = defaultGradient,
}) => {
  return (
    <section className="py-12 md:py-16 px-4" style={{ background: gradient }}>
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-3xl md:text-[40px] font-bold text-white text-center mb-8 md:mb-10 md:leading-[46px]"
          data-aos="fade-up"
        >
          {heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              className="border border-white/70 rounded-lg p-5 md:p-6 hover:border-orange-500 transition duration-300"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              {card.icon && (
                <div className="flex items-center justify-center w-12 h-12 rounded-md bg-white p-1.5 mb-4">
                  <Image
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
              <div className="space-y-4">
                {card.paragraphs.map((text, i) => (
                  <p key={i} className="text-base text-white/90 leading-[22px]">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {buttonText && (
          <div className="text-center mt-8 md:mt-10" data-aos="fade-up">
            <Link
              href={buttonLink}
              className="inline-block bg-orange-600 text-white px-6 py-3 rounded-md border border-orange-600 hover:bg-white hover:text-orange-600 transition"
            >
              {buttonText}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default WhyChooseCards;
