import Link from "next/link";

// Call-to-action banner on a dark black → orange gradient.
// Animates in on scroll (AOS).
const CtaGradient = ({
  heading = "Tell Us What Your Shopify Store Needs",
  paragraph = "Share the workflow, feature, or store issue you want to address. We’ll review the requirements and discuss a practical next step for your project.",
  buttonText = "Book a Shopify Consultation",
  buttonLink = "/contact#contact-section",
}) => {
  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div
          className="relative overflow-hidden rounded-xl bg-black px-6 py-12 md:px-14 md:py-16"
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

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-5xl" data-aos="fade-right" data-aos-delay="100">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {heading}
              </h2>
              <p className="text-lg text-white max-w-3xl">{paragraph}</p>
            </div>

            <div className="shrink-0" data-aos="fade-left" data-aos-delay="200">
              <Link
                href={buttonLink}
                className="inline-block bg-[#ff7200] border border-[#ff7200] text-white px-8 py-3 rounded-[4px] text-[16px] font-medium hover:bg-white hover:text-black hover:border-white transition duration-300"
              >
                {buttonText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaGradient;
