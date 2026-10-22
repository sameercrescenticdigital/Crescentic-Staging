"use client";

import React from "react";
import Image from "next/image";

const LeftIntroBlock = ({
  heading = "Our Shopify Expertise",
  paragraph = "Future-proof your online store with our end-to-end Shopify development services, built to scale, convert, and perform.",
  imageSrc = "/imgs/services/img-1-1.png",
  imageAlt = "Intro Image",
}) => {
  return (
    <div className="md:col-span-4">
      <h2 className="text-[30px] lg:text-5xl font-semibold mb-4">{heading}</h2>
      <p className="text-black text-lg">{paragraph}</p>

      {imageSrc && (
        <div className="w-full">
          <Image
            src={imageSrc}
            width={300}
            height={300}
            alt={imageAlt}
            className="w-full h-auto object-cover mt-6"
          />
        </div>
      )}
    </div>
  );
};

export default LeftIntroBlock;
