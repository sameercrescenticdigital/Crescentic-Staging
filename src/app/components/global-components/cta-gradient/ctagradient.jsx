import Link from "next/link";

// Call-to-action banner on a dark black → orange gradient.
// Animates in on scroll (AOS).
//
// Optional (all off by default, so existing pages look the same):
//   centered        – heading, text and buttons centred, buttons under the text
//   secondaryText   – a second, underlined text link next to the button
//   secondaryLink     (needs both)
//   gradient        – a custom CSS background for the box, e.g.
//                     "linear-gradient(42.15deg, #FF7200 -25.58%, #000000 34.89%, ...)"
//                     It replaces the default soft orange overlay.
//   paddingTop      – space above the section, e.g. "48px" or "3rem" (default 0)
//   paddingBottom   – space below the section, e.g. "24px" (default 48px, pb-12)
const CtaGradient = ({
  heading = "Tell Us What Your Shopify Store Needs",
  paragraph = "Share the workflow, feature, or store issue you want to address. We’ll review the requirements and discuss a practical next step for your project.",
  buttonText = "Book a Shopify Consultation",
  buttonLink = "/contact#contact-section",
  centered = false,
  secondaryText = "",
  secondaryLink = "",
  gradient = "",
  paddingTop = "",
  paddingBottom = "",
}) => {
  const sectionStyle = {};
  if (paddingTop) sectionStyle.paddingTop = paddingTop;
  if (paddingBottom) sectionStyle.paddingBottom = paddingBottom;
  const buttons = (
    <div
      className={`flex flex-wrap items-center gap-x-8 gap-y-4 ${centered ? "justify-center" : ""}`}
    >
      <Link
        href={buttonLink}
        className="inline-block bg-[#ff7200] border border-[#ff7200] text-white px-8 py-3 rounded-[4px] text-[16px] font-medium hover:bg-white hover:text-black hover:border-white transition duration-300"
      >
        {buttonText}
      </Link>
      {secondaryText && secondaryLink && (
        <Link
          href={secondaryLink}
          className="inline-block text-white text-[16px] underline underline-offset-4 hover:text-[#ff7200] transition duration-300"
        >
          {secondaryText}
        </Link>
      )}
    </div>
  );

  return (
    <section
      className="bg-white pb-12 pt-0 px-4"
      style={paddingTop || paddingBottom ? sectionStyle : undefined}
    >
      <div className="max-w-7xl mx-auto ">
        <div
          className={`relative overflow-hidden rounded-xl bg-black px-6 md:px-14 ${centered ? "py-10 md:py-12" : "py-12 md:py-16"}`}
          style={gradient ? { background: gradient } : undefined}
          data-aos="fade-up"
        >
          {/* Black (bottom-left) → orange (top-right), softened by opacity */}
          {!gradient && (
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background:
                  "linear-gradient(to top right, #000000 0%, #000000 15%, #FF7200 100%)",
              }}
              aria-hidden="true"
            ></div>
          )}

          {centered ? (
            <div
              className="relative z-10 flex flex-col items-center text-center"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {heading}
              </h2>
              <p className="text-base md:text-lg text-white max-w-4xl mb-8">
                {paragraph}
              </p>
              {buttons}
            </div>
          ) : (
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="max-w-5xl" data-aos="fade-right" data-aos-delay="100">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {heading}
                </h2>
                <p className="text-lg text-white max-w-3xl">{paragraph}</p>
              </div>

              <div className="shrink-0" data-aos="fade-left" data-aos-delay="200">
                {buttons}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CtaGradient;
