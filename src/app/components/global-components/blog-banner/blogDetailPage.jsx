"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MoveRightIcon } from "lucide-react";
const BlogDetailBanner = ({
  title,
  description,
  imagePath,
  link,
  containerClass = "",
}) => {
  return (
    <section className={`bg-black pt-36 ${containerClass}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10">
          {/* Image Column */}
          <div className="lg:w-1/3 text-end" data-aos="fade-up">
            <Image
              src={imagePath}
              width={450}
              height={400}
              className="rounded object-cover w-full h-auto"
              alt="Blog Banner"
            />
          </div>

          {/* Text Column */}
          <div className="lg:w-2/3 text-white" data-aos="fade-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
            <p className="text-lg mb-8">{description}</p>
            {/* {link && (
              <Link
                href={link}
                className="hidden group lg:inline-flex items-end text-sm font-medium text-primary hover:text-primary/80 transition hover:text-orange-500"
              >
                READ BLOG
                <span className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-[5px]">
                  <MoveRightIcon size={16} />
                </span>
              </Link>
            )} */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailBanner;
