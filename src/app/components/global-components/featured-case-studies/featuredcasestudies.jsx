import Image from "next/image";
import Link from "next/link";

// "Featured Case Studies" section: heading + intro, then 3 cards
// (image on top, title, text, orange pill button). Animates in on scroll (AOS).
//
// Optional (off by default, so existing pages look the same):
//   paddingTop    – space above the section, e.g. "48px" or "3rem"
//   paddingBottom – space below the section, e.g. "48px"
//   Each one, when set, is used on every screen size instead of the
//   default responsive spacing on that side.
const defaultStudies = [
  {
    image: "/imgs/case-study/cs11-img4.png",
    title: "Xebec: Shopify Plus checkout insurance",
    text: "Replaced a third-party shipping insurance app with a custom Shopify Plus checkout integration",
    buttonText: "View the Xebec case study",
    link: "/case-studies/xebec",
  },
  {
    // TODO: no Transferly case study page/image in the project yet –
    // swap in the real image and link once they exist.
    image: "/imgs/case-study/case-study.png",
    title: "Transferly: Inventory transfers and restocking",
    text: "Built a custom inventory transfer app with reorder suggestions and restocking rules tailored to the client’s store operations.",
    buttonText: "View the Transferly case study",
    link: "/case-studies",
  },
  {
    image: "/imgs/case-study/infinity-thumbnail.webp",
    title: "Infinity Computers: Custom storefront",
    text: "Built the Shopify storefront from the ground up with a flexible theme structure and metafields and metaobjects.",
    buttonText: "View the Infinity Computers case study",
    link: "/case-studies/infinity-computers",
  },
];

const FeaturedCaseStudies = ({
  heading = "Featured Shopify Case Studies",
  paragraph = "Real examples of custom Shopify development solving business challenges and driving results",
  studies = defaultStudies,
  textAlign = "center",
  paddingTop = "",
  paddingBottom = "",
}) => {
  const sectionStyle = {};
  if (paddingTop) sectionStyle.paddingTop = paddingTop;
  if (paddingBottom) sectionStyle.paddingBottom = paddingBottom;
  return (
    <section
      className="bg-white py-0 md:pb-0 md:pt-16 lg:pt-0 px-4"
      style={paddingTop || paddingBottom ? sectionStyle : undefined}
    >
      <div className="max-w-7xl mx-auto ">
        <div className={`text-${textAlign} mb-10`} data-aos="fade-up">
          <h2 className="text-3xl md:text-[40px] font-bold text-black mb-4">
            {heading}
          </h2>
          <p className="text-lg text-black max-w-3xl mx-auto">{paragraph}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studies.map((study, idx) => (
            <div
              key={study.title}
              className="group flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition duration-300"
              data-aos="fade-up"
              data-aos-delay={idx * 150}
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-gray-100">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col flex-1 p-3 md:p-6">
                <h3 className="text-2xl font-semibold text-black mb-3 leading-snug">
                  {study.title}
                </h3>
                <p className="text-lg leading-snug text-black mb-6">
                  {study.text}
                </p>
                {/* Button only when the card has one */}
                {study.buttonText && study.link && (
                  <Link
                    href={study.link}
                    className="mt-auto self-start inline-block bg-orange-600 border border-orange-600 text-white px-4 md:px-8 py-3 rounded-full md:text-[16px] hover:bg-white hover:text-orange-600 transition duration-300"
                  >
                    {study.buttonText}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCaseStudies;
