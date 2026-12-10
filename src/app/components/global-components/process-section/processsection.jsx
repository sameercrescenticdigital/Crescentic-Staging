import Image from "next/image";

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
}) => {
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="bg-[#fdeee2] rounded-xl px-4 py-10 md:px-10 md:py-10">
          <h2
            className="text-3xl md:text-5xl font-bold text-black text-center mb-8 md:mb-10"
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
                      alt=""
                      width={18}
                      height={15}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
