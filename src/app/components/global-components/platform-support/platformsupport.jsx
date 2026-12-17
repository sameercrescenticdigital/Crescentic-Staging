import Image from "next/image";
import Link from "next/link";

// "Ecommerce Support Across Different Platforms" section:
// centered heading + intro, a short note with a link, then a 2x2 grid of
// cards. Each card has a tinted logo panel on the left and the text +
// orange button on the right. On mobile the logo panel sits on top.
//
// All text can be changed through props; the defaults are the
// ecommerce support page content.

const linkClass = "underline underline-offset-2 hover:text-orange-600";

const defaultPlatforms = [
  {
    title: "Magento and Adobe Commerce Support",
    logo: "/imgs/services/ecommerce-support-services/magento-logo.webp",
    logoAlt: "Magento logo",
    logoWidth: 256,
    logoHeight: 256,
    bg: "#FFF0E4",
    paragraphs: [
      "Magento and Adobe Commerce stores often use custom code and extensions. They may also connect with payment, ERP, CRM, and shipping tools.",
      <>
        For this reason, our{" "}
        <Link href="/services/magento-development" className={linkClass}>
          Magento development team
        </Link>{" "}
        checks the store before making changes. For upgrades and checkout work, we may use staging, backups, testing, and version control. These steps help lower the risk of errors.
      </>,
      "If your store has no staging site, we explain the risk first. Then, we agree on a safe way to continue.",
    ],
    buttonText: "Magento Development Services",
    buttonLink: "/services/magento-development",
  },
  {
    title: "Shopify Support",
    logo: "/imgs/services/ecommerce-support-services/shopify-logo.webp",
    logoAlt: "Shopify logo",
    logoWidth: 400,
    logoHeight: 400,
    bg: "#F4FFDF",
    paragraphs: [
      <>
        For Shopify stores, we check the theme, apps, custom code, and linked tools. Our{" "}
        <Link href="/services/shopify-development-services" className={linkClass}>
          Shopify development team
        </Link>{" "}
        can help with updates, migrations, apps, and custom features.
      </>,
      "Small changes may go straight to the store. However, checkout work and custom features usually need a test or preview step.",
    ],
    buttonText: "Shopify Development Services",
    buttonLink: "/services/shopify-development-services",
  },
  {
    title: "WooCommerce Support",
    logo: "/imgs/services/ecommerce-support-services/woocommerce-logo.webp",
    logoAlt: "WooCommerce logo",
    logoWidth: 600,
    logoHeight: 358,
    bg: "#F6EFFF",
    paragraphs: [
      "WooCommerce stores often rely on WordPress themes and plugins. They may also use payment tools, hosting, and outside services.",
      "Therefore, we check the parts linked to your request. A small update may need a simple review.",
      <>
        On the other hand, plugin updates and checkout work need more testing. Our{" "}
        <Link href="/services/ecommerce-web-development" className={linkClass}>
          ecommerce web development services
        </Link>{" "}
        also cover WooCommerce fixes and updates.
      </>,
    ],
    buttonText: "WooCommerce Development Services",
    buttonLink: "/services/woocommerce-development",
  },
  {
    title: "BigCommerce Support",
    logo: "/imgs/services/ecommerce-support-services/bigcommerce-logo.webp",
    logoAlt: "BigCommerce logo",
    logoWidth: 300,
    logoHeight: 300,
    bg: "#F4F4F4",
    paragraphs: [
      "For BigCommerce stores, we check the theme, apps, checkout, and connected tools. Simple updates can follow a short review.",
      "For larger changes, we use the available test and preview tools. We also agree on the release steps before the change goes live.",
    ],
    buttonText: "BigCommerce Development Services",
    buttonLink: "/services/bigcommerce-development",
  },
];

const PlatformSupport = ({
  heading = "Ecommerce Support Across Different Platforms",
  paragraph = "Our main steps stay the same on every platform. We review the request, agree on the work, test the result, and report back.",
  note = (
    <>
      However, each platform has different tools and risks. You can also view our{" "}
      <Link href="/services/ecommerce-web-development" className={linkClass}>
        ecommerce web development services
      </Link>
      .
    </>
  ),
  platforms = defaultPlatforms,
}) => {
  return (
    <section className="bg-white py-12 pb-6 md:pb-6 md:pt-[50px] px-4">
      <div className="max-w-7xl mx-auto ">
        <div className="text-center  mx-auto mb-8 md:mb-[25px]" data-aos="fade-up">
          <h2 className="text-3xl md:text-[40px] font-bold text-black mb-4 md:leading-[46px]">
            {heading}
          </h2>
          {paragraph && <p className="text-base md:text-lg text-black max-w-[780px] mx-auto">{paragraph}</p>}
        </div>

        {note && (
          <p className="text-base md:text-lg text-black mb-[15px] text-center" data-aos="fade-up">
            {note}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {platforms.map((item, idx) => (
            <div
              key={item.title}
              className="flex flex-col sm:flex-row border border-gray-200 rounded-lg overflow-hidden hover:border-orange-500 transition duration-300"
              data-aos="fade-up"
              data-aos-delay={(idx % 2) * 100}
            >
              <div
                className="flex items-center justify-center sm:w-[33%] shrink-0 px-6 py-8"
                style={{ backgroundColor: item.bg }}
              >
                <Image
                  src={item.logo}
                  alt={item.logoAlt}
                  width={item.logoWidth}
                  height={item.logoHeight}
                  className="w-28 sm:w-full max-w-[160px] h-auto object-contain"
                />
              </div>

              <div className="flex-1 px-[21px] py-6 md:py-[29px]">
                <h3 className="text-lg font-bold text-black mb-3">{item.title}</h3>
                <div className="space-y-3 mb-5">
                  {item.paragraphs.map((text, i) => (
                    <p key={i} className="text-base text-black leading-[22px]">
                      {text}
                    </p>
                  ))}
                </div>
                {item.buttonText && (
                  <Link
                    href={item.buttonLink}
                    className="inline-block bg-orange-600 text-white text-sm px-5 py-2.5 rounded-full border border-orange-600 hover:bg-white hover:text-orange-600 transition"
                  >
                    {item.buttonText}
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

export default PlatformSupport;
