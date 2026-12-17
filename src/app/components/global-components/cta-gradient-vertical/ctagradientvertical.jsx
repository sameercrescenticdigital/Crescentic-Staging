import Link from "next/link";

// Vertical call-to-action on the same dark black → orange gradient as
// CtaGradient: heading, one or more paragraphs, then the button below,
// all left-aligned. Animates in on scroll (AOS).
//
// `paragraphs` is a list; each item can be plain text or JSX with
// <strong> and links, e.g.
//   paragraphs={[
//     "Plain text paragraph.",
//     <>Text with a <Link href="/x">link</Link>.</>,
//   ]}
//
// Optional (off by default, so existing pages look the same):
//   paddingTop    – space above the section, e.g. "48px" or "3rem" (default 0)
//   paddingBottom – space below the section, e.g. "48px" (default 0)
const defaultParagraphs = [
  <>
    We partner with established retailers, enterprise teams, and B2B brands that
    need <strong>Magento development services</strong> for complex catalogs,
    custom pricing, buyer workflows, system links, or ongoing site updates.
  </>,
  <>
    Although a custom build takes planning, you can also review our{" "}
    <Link href="/services/b2b-ecommerce-development">
      B2B ecommerce development service
    </Link>{" "}
    if you are weighing a larger B2B build.
  </>,
];

const CtaGradientVertical = ({
  heading = "Is Magento development services right for your team?",
  paragraphs = defaultParagraphs,
  buttonText = "Book A Magento Consultation",
  buttonLink = "/contact#contact-section",
  paddingTop = "",
  paddingBottom = "",
}) => {
  const sectionStyle = {};
  if (paddingTop) sectionStyle.paddingTop = paddingTop;
  if (paddingBottom) sectionStyle.paddingBottom = paddingBottom;
  return (
    <section
      className="bg-white py-0  px-4"
      style={paddingTop || paddingBottom ? sectionStyle : undefined}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="relative overflow-hidden rounded-xl bg-black px-6 py-10 md:px-10 md:py-12"
          data-aos="fade-up"
        >
          {/* Black (bottom-left) → orange (top-right), softened by opacity */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "linear-gradient(to top right, #000000 0%, #000000 15%, #FF7200 100%)",
            }}
            aria-hidden="true"
          ></div>

          <div className="relative z-10" data-aos="fade-up" data-aos-delay="100">
            <h2 className="text-3xl md:text-[40px] font-bold text-white mb-5 leading-tight">
              {heading}
            </h2>

            <div className="space-y-4 max-w-6xl text-base md:text-[17px] leading-relaxed text-white [&_strong]:font-bold [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-[#ff7200]">
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {buttonText && buttonLink && (
              <Link
                href={buttonLink}
                className="inline-block mt-8 bg-[#ff7200] border border-[#ff7200] text-white px-6 py-3 rounded-[4px] text-[16px] font-medium hover:bg-white hover:text-black hover:border-white transition duration-300"
              >
                {buttonText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaGradientVertical;
