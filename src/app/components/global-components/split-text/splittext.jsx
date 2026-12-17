// Heading on the left, a thin divider, paragraphs on the right, on a
// peach background. Animates in on scroll (AOS).
//
// Two looks:
//   boxed={false} (default) -> peach band across the full page width
//   boxed={true}            -> peach box with rounded corners, inside the page width
//
// `paragraphs` is a list; each item can be plain text or text with links:
//   paragraphs={[
//     "First paragraph.",
//     <>Read more on <Link href="/blog">our blog</Link>.</>,
//   ]}
//
// Optional widths (off by default, so existing pages look the same).
//   Mobile (under 768px): heading and text always stack full width.
//   Tablet (768px-1099px): when any heading width prop below is set (or
//                  tabletHalf), heading and text are split 45/55 and the
//                  width props are ignored.
//   1100px and up: the width props apply.
//
//   headingWidth – heading column width, e.g. "45%" or "420px"
//                  (default 35%); the text column takes the rest
//   headingMaxWidth – cap for the heading column, e.g. "420px"
//   maxWidth     – max width of the whole content, e.g. "1000px" or "80%"
//                  (default: the normal page width, max-w-7xl)
//   tabletHalf   – 45/55 on tablet even without any width props
const SplitText = ({
  heading = "Give Your Sales Team More Time for Key Accounts",
  paragraphs = [
    "A repeat order often takes three people to finish. First, the buyer emails a list of SKUs. Next, a sales rep checks past prices. Then, your team types the order in by hand. Finally, if a count is wrong, the email chain starts all over.",
    "Instead, we move those slow steps into your store. Buyers check their own prices and pack sizes before they pay. As a result, your reps can spend that time winning new shops or closing big deals.",
  ],
  boxed = false,
  backgroundColor = "bg-[#fdeee2]",
  color = "text-black",
  headingWidth = "",
  headingMaxWidth = "",
  maxWidth = "",
  tabletHalf = false,
}) => {
  const widthStyle = maxWidth ? { maxWidth } : undefined;
  const headingVars = {};
  if (headingWidth) headingVars["--split-heading-w"] = headingWidth;
  if (headingMaxWidth) headingVars["--split-heading-max"] = headingMaxWidth;
  // Heading column classes. With no width props and no tabletHalf these are
  // the same as before (35% from tablet up).
  let headingClass;
  if (tabletHalf || headingWidth || headingMaxWidth) {
    headingClass = [
      "md:w-[45%] md:shrink-0",
      headingWidth ? "min-[1100px]:w-[var(--split-heading-w)]" : "min-[1100px]:w-[35%]",
      headingMaxWidth ? "min-[1100px]:max-w-[var(--split-heading-max)]" : "",
    ].join(" ");
  } else {
    headingClass = "md:w-[35%]";
  }

  const content = (
    <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-0">
      <div
        className={`${headingClass.trim()} md:pr-10`}
        style={headingWidth || headingMaxWidth ? headingVars : undefined}
        data-aos="fade-right"
      >
        <h2 className={`text-3xl md:text-[40px] font-bold ${color} leading-tight`}>
          {heading}
        </h2>
      </div>

      <div
        className="md:flex-1 md:border-l md:border-gray-500 md:pl-10 space-y-5 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-orange-600 [&_a]:transition"
        data-aos="fade-left"
        data-aos-delay="100"
      >
        {paragraphs.map((para, idx) => (
          <p key={idx} className={`text-lg leading-snug ${color}`}>
            {para}
          </p>
        ))}
      </div>
    </div>
  );

  if (boxed) {
    return (
      <section className="bg-white py-12 px-4">
        <div className="max-w-7xl mx-auto " style={widthStyle}>
          <div className="bg-[#fdeee2] rounded-xl px-6 py-10 md:px-12 md:py-12">
            {content}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`${backgroundColor} py-8 md:py-10`}>
      <div className="max-w-7xl mx-auto px-4" style={widthStyle}>
        {content}
      </div>
    </section>
  );
};

export default SplitText;
