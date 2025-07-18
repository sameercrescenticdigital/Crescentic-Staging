"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const BlogGridSection = () => {
  const blogs = [
    {
      title: "The Role of Staff Augmentation in Driving Business Growth",
      img: "/imgs/blog/card-img1.png",
      link: "/blog/the-role-of-staff-augmentation-in-driving-growth",
      excerpt:
        "If you run a growing business or manage a digital team, you’ve probably faced this dilemma",
    },
    {
      title: "Staying Ahead: Magento eCommerce Trends to Watch in 2024",
      img: "/imgs/blog/card-img2.png",
      link: "/blog/magento-ecommerce-trends-to-watch-in-2024",
      excerpt:
        "In the world of online shopping, staying ahead of the curve can make or break a business.",
    },
    {
      title:
        "Why Monthly Website Maintenance with Crescentic is Essential",
      img: "/imgs/blog/card-img3.png",
      link: "/blog/why-monthly-website-maintenance-with-crescentic-is-essential",
      excerpt:
        "Imagine you’re running a beautiful shop in the heart of a busy city.",
    },
    {
      title:
        "Building a WordPress Website Using AI: A Step-by-Step Guide",
      img: "/imgs/blog/card-img4.png",
      link: "/blog/building-a-wordPress-website-using-ai-a-step-by-step-guide",
      excerpt:
        "Making a website used to seem like a complex process that involved coding, developing and optimizing.",
    },
    {
      title:
        "Is an eCommerce Website Necessary for Selling Your Products?",
      img: "/imgs/blog/card-img5.png",
      link: "/blog/is-an-eCommerce-website-necessary-for-selling-your-products",
      excerpt:
        "Most entrepreneurs wake up one morning and wonder, Do I really need my own online store?",
    },
    {
      title:
        "Boosting Sales with Podcasts: A Growth Strategy for Businesses",
      img: "/imgs/blog/card-img6.png",
      link: "/blog/boosting-sales-with-podcasts-a-growth-strategy-for-businesses",
      excerpt:
        "Podcasts have grown into effective tools for companies trying to connect, convert and expand.",
    },
    {
      title:
        "The Impact of Digital Marketing on eCommerce Business",
      img: "/imgs/blog/card-img7.png",
      link: "/blog/the-impact-of-digital-marketing-on-eCommerce-business",
      excerpt:
        "Operating an eCommerce company without digital marketing is like setting up shop in the middle of nowhere.",
    },
    {
      title:
        "The Impact of Social Media on Retention: Why It Works",
      img: "/imgs/blog/card-img8.png",
      link: "/blog/the-impact-of-social-media-on-retention-why-it-works",
      excerpt:
        "In today’s digital world, social media is essential for growth and engagement. It’s more than posting content.",
    },
    {
      title:
        "Why White Label Services Might Be the Best Investment for Your Business",
      img: "/imgs/blog/card-img9.png",
      link: "/blog/why-white-label-services-might-be-the-best-investment-for-your-business",
      excerpt:
        "Companies today are looking for ways to save time, reduce costs, and expand their service offerings.",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-8">
          {blogs.map((item, idx) => (
            <Link
              href={item.link}
              key={idx}
              className="block group transition-transform duration-300 hover:scale-[1.02]"
            >
              <div className="rounded-lg overflow-hidden shadow-md" data-aos="flip-up">
                <Image
                  src={item.img}
                  width={394}
                  height={494}
                  alt="Blog Image"
                  className="w-full h object-cover"
                />
                <div className="p-5">
                  <h4 className="text-white text-2xl font-semibold mb-2 text-center">
                    {item.title}
                  </h4>
                  <p className="text-gray-300 text-lg text-center mb-4">
                    {item.excerpt}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGridSection;
