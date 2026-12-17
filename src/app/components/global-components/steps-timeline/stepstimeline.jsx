// Numbered steps joined by an orange line, inside a peach box.
// Desktop: steps side by side with a line between the numbers.
// Mobile: steps stacked, no line. Animates in on scroll (AOS).
const defaultSteps = [
  {
    title: "Walk through one real order.",
    text: "First, show us how a buyer gets a price, places an order, and gets an invoice. Then, we will spot where your team has to step in.",
  },
  {
    title: "Agree on the plan.",
    text: "Next, we will show you what Shopify does out of the box, what needs custom code, and what the build will cost.",
  },
  {
    title: "Build and test with buyer accounts.",
    text: "Finally, we will check what each buyer sees, what they pay, and what reaches your warehouse. Meanwhile, your staff can run a test order from sign-in to shipping before launch.",
  },
];

const StepsTimeline = ({
  heading = "How We Take A Wholesale Store From Plan To Launch",
  steps = defaultSteps,
}) => {
  // Number of columns on desktop = number of steps (max 4)
  const cols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  }[Math.min(Math.max(steps.length, 2), 4)];

  return (
    <section className="bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto ">
        <div className="bg-[#fdeee2] rounded-xl px-6 py-10 md:px-10 md:py-14">
          <h2
            className="text-3xl md:text-4xl font-bold text-black text-center mb-10"
            data-aos="fade-up"
          >
            {heading}
          </h2>

          <div className={`grid grid-cols-1 ${cols} gap-10 md:gap-8`}>
            {steps.map((step, idx) => (
              <div
                key={step.title}
                className="relative flex flex-col items-center text-center"
                data-aos="fade-up"
                data-aos-delay={idx * 200}
              >
                {/* Line to the next number (desktop only) */}
                {idx < steps.length - 1 && (
                  <span
                    className="hidden md:block absolute top-6 left-[calc(50%+2.25rem)] w-[calc(100%-4.5rem+2rem)] h-px bg-[#ff7200]"
                    aria-hidden="true"
                  ></span>
                )}

                <span className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[#ff7200] text-white text-xl font-bold mb-5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-semibold text-black mb-2">
                  {step.title}
                </h3>
                <p className="text-lg leading-snug text-black max-w-sm">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsTimeline;
