import Image from "next/image";
import Link from "next/link";

const servicesData = [
  {
    title: "The Role of Staff Augmentation in Driving Business Growth",
    image: "/imgs/blog-cards/blog-img1.png",
    description:
      "If you run a growing business or manage a digital team, you’ve probably faced this dilemma",
    slug: "/the-role-of-staff-augmentation-in-driving-growth",
  },
  {
    title: "Staying Ahead: Magento eCommerce Trends to Watch in 2024",
    image: "/imgs/blog-cards/blog-img2.png",
    description:
      "In the world of online shopping, staying ahead of the curve can make or break a business.",
    slug: "/magento-ecommerce-trends-to-watch-in-2024",
  },
  {
    title: "Why Monthly Website Maintenance with Crescentic is Essential",
    image: "/imgs/blog-cards/blog-img3.png",
    description:
      "Imagine you’re running a beautiful shop in the heart of a busy city. ",
    slug: "/why-monthly-website-maintenance-with-crescentic-is-essential",
  },
];

const BlogCards = () => {
  return (
    <section
      className="body-font bg-white bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: "url('/imgs/shaded-bg.png')" }}
    >
      <div className="container px-5 py-24 mx-auto">
        <h2
          className="text-3xl text-center mb-10 md:text-5xl font-bold text-white"
          data-aos="zoom-out"
        >
          Elevate Your Digital Experience
        </h2>
        <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
          {servicesData.map((service, index) => (
            <div
              className="p-4 md:w-1/3 sm:mb-0 mb-6"
              data-aos="fade-down"
              key={index}
            >
              <Link href={`/blog/${service.slug}`} className="block group">
                <div className="rounded-lg overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="lg:h-96 md:h-36 w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-center justify-between px-4 gap-3 mt-5">
                  <h2 className="text-2xl font-medium title-font text-white">
                    {service.title}
                  </h2>
                  <p className="leading-relaxed px-4 text-white mt-2 text-lg">
                    {service.description}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogCards;
