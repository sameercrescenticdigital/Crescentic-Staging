import Image from "next/image";

// "Who We Work With" section: heading + intro on the left,
// a 2-column grid of bordered cards with an orange check on the right.
// Animates in on scroll (AOS).
//
// Optional (all off by default, so existing pages look the same):
//   dark       – dark gradient box with white text and light card borders
//   gradient   – custom CSS background for the dark box
//   listIntro  – small line above the cards, e.g. "For example, it may be a fit when:"
//   checkIcon  – a different check icon
//   fullWidth  – with `dark`: the gradient runs edge to edge instead of a rounded box
//   note       – small line under the cards (light and dark versions)
//
// Items can be plain strings (one line with a check, as before) or objects
// { title, text } for a bigger card: check + bold title, with the text
// underneath (text can be JSX with links). With objects, an odd last card
// spans the full row.
const defaultItems = [
  "Growing brands with custom storefront or workflow needs",
  "Established retailers upgrading a current Shopify store",
  "Shopify Plus merchants with custom checkout or business rules",
  "Ecommerce teams linking Shopify with external tools",
  "Businesses planning a site move or a full store rebuild",
  "Service brands that want POD setup on their service based sites.",
];

const defaultDarkGradient =
  "linear-gradient(44.2deg, #000000 -9.78%, #FF7200 257.88%, #000000 339.42%)";

const WhoWeWorkWith = ({
  heading = "Who We Work With for Shopify Development Services",
  paragraph = "In fact, we partner with ecommerce teams that need Shopify development services beyond basic theme settings and app setups, including:",
  items = defaultItems,
  dark = false,
  gradient = "",
  listIntro = "",
  checkIcon = "",
  fullWidth = false, // with `dark`: gradient fills the whole page width, no rounded box
  note = "",
}) => {
  if (dark) {
    const bg = { background: gradient || defaultDarkGradient };
    return (
      <section
        className={fullWidth ? "py-[30px] md:py-[50px]" : "bg-white py-12 md:py-16"}
        style={fullWidth ? bg : undefined}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div
            className={`flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-14 ${fullWidth ? "" : "rounded-xl px-6 py-10 md:px-12 md:py-14"}`}
            style={fullWidth ? undefined : bg}
          >
            <div className="w-full lg:w-[36%]" data-aos="fade-right">
              <h2 className="text-3xl md:text-[40px] font-bold text-white mb-4 md:leading-[46px]">
                {heading}
              </h2>
              <p className="text-base md:text-[16px] text-white">{paragraph}</p>
            </div>

            <div className="w-full lg:flex-1">
              {listIntro && (
                <p className="text-base text-white mb-3" data-aos="fade-up">
                  {listIntro}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {items.map((item, idx) =>
                  typeof item === "object" && item !== null && !Array.isArray(item) && item.title ? (
                    <div
                      key={item.title}
                      className={`border border-white/70 rounded-[15px] px-[14px] py-[19px] hover:border-orange-500 transition duration-300 ${
                        items.length % 2 === 1 && idx === items.length - 1 ? "sm:col-span-2" : ""
                      }`}
                      data-aos="fade-up"
                      data-aos-delay={idx * 100}
                    >
                      <div className="flex items-start gap-3 mb-2">
                        <Image
                          src={checkIcon || "/imgs/icons/check-orange-thick.webp"}
                          alt=""
                          aria-hidden="true"
                          width={20}
                          height={20}
                          className="shrink-0 mt-0.5 w-5 h-5 object-contain"
                        />
                        <h3 className="text-base md:text-lg font-bold leading-snug text-white">{item.title}</h3>
                      </div>
                      {item.text && (
                        <div className="pl-8 text-base leading-snug text-white [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-orange-500">
                          {item.text}
                        </div>
                      )}
                    </div>
                  ) : (
                  <div
                    key={item}
                    className="flex items-start gap-3 border border-white/70 rounded-[15px] px-[14px] py-[19px] hover:border-orange-500 transition duration-300"
                    data-aos="fade-up"
                    data-aos-delay={idx * 100}
                  >
                    <Image
                      src={checkIcon || "/imgs/icons/check-orange-thick.webp"}
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="shrink-0 mt-0.5 w-5 h-5 object-contain"
                    />
                    <p className="text-base leading-snug text-white">{item}</p>
                  </div>
                  )
                )}
              </div>
              {note && (
                <p className="text-base text-white mt-4" data-aos="fade-up">
                  {note}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-10 md:py-16 px-4 ">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">
        <div className="w-full lg:w-[36%]" data-aos="fade-right">
          <h2 className="text-3xl md:text-[40px] font-bold text-black mb-4 md:leading-[46px]">
            {heading}
          </h2>
          <p className="text-lg text-black">{paragraph}</p>
        </div>

        <div className="w-full lg:flex-1">
          {listIntro && (
            <p className="text-lg text-black mb-3">{listIntro}</p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {items.map((item, idx) => (
              <div
                key={item}
                className="flex items-start gap-3 border border-gray-500 rounded-xl px-3 py-3 hover:border-orange-600 transition duration-300"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <Image
                  src={checkIcon || "/imgs/icons/check-orange.svg"}
                  alt="Orange check mark"
                  width={20}
                  height={20}
                  className="shrink-0 mt-1"
                />
                <p className="text-lg leading-snug text-black">{item}</p>
              </div>
            ))}
          </div>
          {note && (
            <p className="text-lg text-black mt-4" data-aos="fade-up">
              {note}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default WhoWeWorkWith;
