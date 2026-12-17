import Image from "next/image";
import Link from "next/link";

// "Our ... Process" section: numbered steps in one white card,
// with orange arrows between them. Animates in on scroll (AOS).
const defaultSteps = [
  {
    title: "Understand the Need",
    text: "First, we discuss your business goals, your current store, and what success looks like.",
  },
  {
    title: "Define the Solution",
    text: "Next, we map out the scope, tech plan, and timeline before any code is written.",
  },
  {
    title: "Build and Review",
    text: "Then, we build the agreed features and share updates for your team to test and review.",
  },
  {
    title: "Launch and Support",
    text: "Finally, we prep your site for launch and stay on hand for ongoing updates as your needs grow",
  },
];

const ProcessSection = ({
  heading = "Our Shopify Development Process",
  steps = defaultSteps,
  // Optional (off by default, so existing pages look the same):
  //   buttonText / buttonLink – show a centred orange button under the steps
  //   noBg                    – remove the peach background box
  //   paddingTop / paddingBottom – space above / below the section,
  //                             e.g. "48px" or "3rem" (default 0)
  buttonText = "",
  buttonLink = "/contact#contact-section",
  noBg = false,
  paddingTop = "",
  paddingBottom = "",
}) => {
  const sectionStyle = {};
  if (paddingTop) sectionStyle.paddingTop = paddingTop;
  if (paddingBottom) sectionStyle.paddingBottom = paddingBottom;
  return (
    <section
      className="bg-white px-4"
      style={paddingTop || paddingBottom ? sectionStyle : undefined}
    >
      <div className="max-w-[1280px] mx-auto ">
        <div className={noBg ? "py-10" : "bg-[#fdeee2] rounded-xl px-4 py-10 md:px-10 md:py-10"}>
          <h2
            className="text-3xl md:text-[40px] font-bold text-black text-center mb-8 md:mb-10"
            data-aos="fade-up"
          >
            {heading}
          </h2>

          <div
            className="bg-white border border-[#f1e4d8] rounded-xl px-6 py-8 md:px-10 md:py-10 flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {steps.map((step, idx) => (
              <div key={step.title} className="contents">
                <div
                  className="flex-1"
                  data-aos="fade-up"
                  data-aos-delay={200 + idx * 150}
                >
                  <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#ff7200] text-white text-2xl font-bold mb-5">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold text-black mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[16px] leading-snug text-black">{step.text}</p>
                </div>

                {idx < steps.length - 1 && (
                  <div
                    className="flex justify-center shrink-0 lg:mt-[100px]"
                    data-aos="fade-in"
                    data-aos-delay={300 + idx * 150}
                  >
                    <Image
                      className="rotate-90 lg:rotate-0"
                      src="/imgs/icons/process-arrow.svg"
                      alt="Arrow pointing to the next step"
                      width={18}
                      height={15}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {buttonText && (
            <div className="text-center mt-8 md:mt-10" data-aos="fade-up">
              <Link
                href={buttonLink}
                className="inline-block bg-orange-600 text-white px-6 py-3 rounded-full border border-orange-600 hover:bg-white hover:text-orange-600 transition"
              >
                {buttonText}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
