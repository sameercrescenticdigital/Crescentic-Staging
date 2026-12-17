import Image from "next/image";
import Link from "next/link";

// "What Ecommerce Support Can Cover" section: a peach rounded box with a
// heading, intro, a 3-column grid of bordered items with an orange check,
// and a white note box at the bottom.
//
// All text can be changed through props; the defaults are the
// ecommerce support page content.

const defaultItems = [
  "Bug fixes and issue checks",
  "Theme, app, plugin, and extension updates",
  "Checkout and store flow fixes",
  "New store features",
  "Payment and data link issues",
  "Speed and performance checks",
  "Security and maintenance tasks",
  "Testing after updates",
];

const defaultNote = (
  <>
    Some requests may grow into larger projects. For example, this can include a rebuild, platform move, major upgrade, or new system link.
    <br />
    In that case, we explain the new scope first. Larger work can be handled through our{" "}
    <Link
      href="/services/custom-website-development"
      className="text-orange-600 underline underline-offset-2 hover:text-orange-700"
    >
      custom website development services.
    </Link>
  </>
);

const SupportCoverage = ({
  heading = "What Ecommerce Support Can Cover",
  paragraph = (
    <>
      Depending on your platform and plan, our <strong>ecommerce support</strong> may include:
    </>
  ),
  items = defaultItems,
  note = defaultNote,
  bgColor = "#FFF0E4",
  checkIcon = "/imgs/icons/check-orange.svg",
}) => {
  return (
    <section className="bg-white py-12 md:pt-6 md:pb-[50px] px-4">
      <div className="max-w-7xl mx-auto ">
        <div
          className="rounded-xl px-6 py-10 md:px-[38px] md:py-12"
          style={{ backgroundColor: bgColor }}
        >
          <h2
            className="text-3xl md:text-[40px] font-bold text-black mb-3 md:leading-[46px]"
            data-aos="fade-up"
          >
            {heading}
          </h2>
          {paragraph && (
            <p className="text-base md:text-lg text-black mb-6" data-aos="fade-up">
              {paragraph}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {items.map((item, idx) => (
              <div
                key={item}
                className="flex items-center gap-3 border border-black rounded-[15px] px-[14px] py-[19px] hover:border-orange-500 transition duration-300"
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 100}
              >
                <Image
                  src={checkIcon}
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  className="shrink-0 w-5 h-5 object-contain"
                />
                <p className="text-base leading-snug text-black">{item}</p>
              </div>
            ))}
          </div>

          {note && (
            <div
              className="bg-white rounded-lg px-5 py-4 mt-5 md:mt-6 text-base text-black leading-relaxed"
              data-aos="fade-up"
            >
              {note}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SupportCoverage;
