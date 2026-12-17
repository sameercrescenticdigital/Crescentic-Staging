import Image from "next/image";

// "Find Where Shoppers Drop Off" section: heading + paragraphs on the left,
// a funnel of stages on the right. Each stage is a trapezoid that is a bit
// narrower than the one above it, going from light peach to full orange.
// Animates in on scroll (AOS).
const defaultParagraphs = [
  "More traffic will not fix a product page that leaves key questions open or a checkout that feels hard to use. First, we look at the path from landing page to buy. Then, we spot where visitors pause, leave, or hit a snag.",
  "In addition, the review can cover product pages, category pages, landing pages, cart, checkout, forms, and the mobile shopping experience.",
];

const defaultStages = [
  { icon: "/imgs/services/ecommerce-cro/funnel-store-visit.webp", label: "Store Visit" },
  { icon: "/imgs/services/ecommerce-cro/funnel-product-views.webp", label: "Product Views" },
  { icon: "/imgs/services/ecommerce-cro/funnel-add-to-cart.webp", label: "Add to Cart" },
  { icon: "/imgs/services/ecommerce-cro/funnel-checkout.webp", label: "Checkout" },
  { icon: "/imgs/services/ecommerce-cro/funnel-purchase.webp", label: "Purchase" },
];

// Top stage → bottom stage
const stageColors = ["#ffead9", "#ffcea6", "#ffb173", "#ff9540", "#FF7200"];

const FunnelSection = ({
  heading = "Find Where Shoppers Drop Off",
  paragraphs = defaultParagraphs,
  stages = defaultStages,
  // Optional (off by default, so the current funnel stays the same):
  // pass `image` to show a picture on the right instead of the funnel.
  image = "",
  imageAlt = "",
  imageWidth = 600,
  imageHeight = 600,
}) => {
  const count = stages.length;
  // Top stage is 100% wide, the bottom one ends at 50%.
  const widthAt = (i) => 100 - (50 * i) / count;

  return (
    <section className="bg-white py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">
        {/* Text */}
        <div className="w-full lg:w-[60%]" data-aos="fade-right">
          <h2 className="text-3xl md:text-[40px] font-bold text-black mb-5 leading-tight">
            {heading}
          </h2>
          <div className="space-y-5 text-base md:text-lg leading-relaxed text-black [&_strong]:font-bold [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-orange-600">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        {image ? (
          <div className="w-full max-w-[420px] mx-auto lg:mx-0 lg:ml-auto lg:w-[35%]" data-aos="fade-left">
            <Image
              src={image}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              className="w-full h-auto object-contain"
            />
          </div>
        ) : (
        /* Funnel */
        <div
          className="w-full max-w-[420px] mx-auto lg:mx-0 lg:ml-auto lg:w-[35%] flex flex-col items-center gap-2"
          role="list"
          aria-label="Shopping funnel stages"
        >
          {stages.map((stage, idx) => {
            const top = widthAt(idx);
            const bottom = widthAt(idx + 1);
            // How far the bottom edge steps in on each side, as % of this stage
            const inset = ((top - bottom) / 2 / top) * 100;
            return (
              <div
                key={stage.label}
                role="listitem"
                className="flex items-center justify-center gap-2 h-12 md:h-[52px] text-sm md:text-base font-semibold text-black"
                style={{
                  width: `${top}%`,
                  backgroundColor: stageColors[idx % stageColors.length],
                  clipPath: `polygon(0 0, 100% 0, ${100 - inset}% 100%, ${inset}% 100%)`,
                }}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                {stage.icon && (
                  <Image
                    src={stage.icon}
                    alt=""
                    aria-hidden="true"
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain"
                  />
                )}
                <span>{stage.label}</span>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
};

export default FunnelSection;
