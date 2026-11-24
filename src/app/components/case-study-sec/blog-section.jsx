import React from "react";
import Image from "next/image";
import Link from "next/link";

const blogs = [
  {
    title: "Google Ads Cost in 2026: What You Really Pay & Why",
    excerpt:
      "Google Ads is still the best option for companies of all sizes in 2026. This is because it provides users with what they are looking for.",
    img: "/imgs/blogs/google-ads-blog.webp",
    link: "/blog/search-engine-marketing-a-complete-guide-for-businesses",
  },
  {
    title: "How Our Shopify Redesign Helped SVBazaar Double Their Revenue",
    excerpt:
      "The Shopify store of SVBazaar was redesigned to solve major problems like poor speed, bad mobile functionality and an old design.",
    img: "/imgs/blogs/svbazaar-blog.webp",
    link: "/blog/conversion-rate-optimization-cro-data-driven-strategies-for-higher-conversions",
  },
  {
    title: "Shopify Development Cost in 2026: How Much Should You Budget?",
    excerpt:
      "Do you plan to grow and develop your Shopify E-commerce platform in 2026? Understanding the corresponding expenses is important.",
    img: "/imgs/blogs/shopify-dev-blog.webp",
    link: "/blog/5-secrets-to-successful-shopify-development-that-unlock-your-e-commerce-potential",
  },
];

const Blogsection = () => {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          className="text-black text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12"
          data-aos="fade-up"
        >
          Our Recent Blogs
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
          {blogs.map((item, idx) => (
            <article
              key={idx}
              className="flex flex-col bg-white border border-black rounded-md overflow-hidden transition-shadow duration-300 hover:shadow-lg"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <Link href={item.link} className="block overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={600}
                  height={340}
                  loading="lazy"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="w-full aspect-[16/9] object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>

              <div className="flex flex-col flex-1 items-center text-center px-5 pt-4 pb-5">
                <h3 className="text-black text-lg md:text-xl font-semibold leading-snug mb-2">
                  <Link href={item.link} className="hover:text-orange-600 transition-colors">
                    {item.title}
                  </Link>
                </h3>

                <p className="text-black text-sm md:text-base leading-relaxed mb-5 flex-1">
                  {item.excerpt}
                </p>

                <Link
                  href={item.link}
                  className="w-full max-w-[220px] bg-orange-500 hover:bg-orange-600 text-white text-sm md:text-base py-2.5 rounded-sm transition-colors duration-300"
                >
                  View Blog
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogsection;