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
const SplitText = ({
  heading = "Give Your Sales Team More Time for Key Accounts",
  paragraphs = [
    "A repeat order often takes three people to finish. First, the buyer emails a list of SKUs. Next, a sales rep checks past prices. Then, your team types the order in by hand. Finally, if a count is wrong, the email chain starts all over.",
    "Instead, we move those slow steps into your store. Buyers check their own prices and pack sizes before they pay. As a result, your reps can spend that time winning new shops or closing big deals.",
  ],
  boxed = false,
  backgroundColor = "bg-[#fdeee2]",
}) => {
  const content = (
    <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-0">
      <div className="md:w-[38%] md:pr-10" data-aos="fade-right">
        <h2 className="text-3xl md:text-[40px] font-bold text-black leading-tight">
          {heading}
        </h2>
      </div>

      <div
        className="md:flex-1 md:border-l md:border-gray-500 md:pl-10 space-y-5 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-orange-600 [&_a]:transition"
        data-aos="fade-left"
        data-aos-delay="100"
      >
        {paragraphs.map((para, idx) => (
          <p key={idx} className="text-lg leading-snug text-black">
            {para}
          </p>
        ))}
      </div>
    </div>
  );

  if (boxed) {
    return (
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#fdeee2] rounded-xl px-6 py-10 md:px-14 md:py-14">
            {content}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`${backgroundColor} py-8 md:py-10`}>
      <div className="max-w-7xl mx-auto px-4">{content}</div>
    </section>
  );
};

export default SplitText;
