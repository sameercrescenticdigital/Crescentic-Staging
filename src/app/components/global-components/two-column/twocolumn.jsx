"use client";

import React from "react";
import SixCardSlider from "@/app/components/global-components/card-slider/cardsslider";
import LeftIntroBlock from "../left-intro-block/Leftintroblock";


const TwoColumnSection = ({
  heading,
  paragraph,
  imageSrc,
  imageAlt,
  cards = [],
  backgroundImage = "/imgs/3d-bg.png",
  textColor,
  iconWidth = 60,
  iconHeight = 60,
}) => {
  const isWhite = textColor?.toLowerCase() === "white";

  return (
    <section
      className="py-16 bg-cover bg-no-repeat bg-center"
      // data-lazy-bg={backgroundImage} // lazy background

      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "top center",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
            isWhite ? "[&_*]:!text-white" : ""
          }`}
        >
          {/* Left Column */}
          <div className="lg:col-span-4 w-full" data-aos="fade-right">
            <LeftIntroBlock
              heading={heading}
              paragraph={paragraph}
              imageSrc={imageSrc}
              imageAlt={imageAlt}
            />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8 w-full" data-aos="fade-up-left">
            <SixCardSlider
  cards={cards}
  customStyle={"!bg-transparent border-white"}
  iconWidth={iconWidth}
  iconHeight={iconHeight}
/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TwoColumnSection;
