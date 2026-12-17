import Image from "next/image";
import Link from "next/link";

// Case study section: heading, then 2 cards side by side.
// Each card: image on the left half, title + text + orange pill button on
// the right half. On mobile the image sits on top of the text.
// Animates in on scroll (AOS).
const defaultStudies = [
  {
    image: "/imgs/case-study/cs7-img1.png",
    imageAlt: "AveneDerm Magento B2B store homepage on a laptop",
    title: "AveneDerm",
    text: "AveneDerm needed a store for skin doctors, pharmacies, and clinics. As a result, Crescentic built a custom Magento B2B site with buyer group pricing, account approval, stock updates, and bulk ordering.",
    buttonText: "Read the AveneDerm case study",
    link: "/case-studies/avenederm",
  },
  {
    image: "/imgs/case-study/cs6-img1.png",
    imageAlt: "RF Salon Magento B2B store homepage on a laptop",
    title: "RF Salon",
    text: "Similarly, RF Salon needed a better way for salon pros and trade buyers to order in bulk. Because its store now has custom B2B flows, it supports buyer-specific pricing, business account approval, bulk orders, and fast reorders.",
    buttonText: "Read the RF Salon case study",
    link: "/case-studies/rfsalon",
  },
];

const SplitCaseStudies = ({
  heading = "Magento B2B Work: AveneDerm and RF Salon",
  paragraph = "",
  studies = defaultStudies,
}) => {
  return (
    <section className="bg-white py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8 md:mb-10" data-aos="fade-up">
          <h2 className="text-3xl md:text-[40px] font-bold text-black text-center">
            {heading}
          </h2>
          {paragraph && (
            <p className="text-lg text-black mt-4 max-w-3xl">{paragraph}</p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {studies.map((study, idx) => (
            <div
              key={study.title}
              className="group flex flex-col sm:flex-row bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300"
              data-aos="fade-up"
              data-aos-delay={idx * 150}
            >
              {/* Image: left half */}
              <div className="relative w-full sm:w-1/2 aspect-[4/3] sm:aspect-auto sm:min-h-[260px] overflow-hidden bg-gray-100">
                <Image
                  src={study.image}
                  alt={study.imageAlt || study.title}
                  fill
                  sizes="(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Text: right half */}
              <div className="flex flex-col justify-center w-full sm:w-1/2 p-5 md:p-6">
                <h3 className="text-xl md:text-2xl font-semibold text-black mb-2 leading-snug">
                  {study.title}
                </h3>
                <p className="text-base leading-snug text-black mb-5">
                  {study.text}
                </p>
                {/* Button only when the card has one */}
                {study.buttonText && study.link && (
                  <Link
                    href={study.link}
                    className="self-start inline-block bg-orange-600 border border-orange-600 text-white px-4 py-2.5 rounded-full text-sm hover:bg-white hover:text-orange-600 transition duration-300"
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

export default SplitCaseStudies;
