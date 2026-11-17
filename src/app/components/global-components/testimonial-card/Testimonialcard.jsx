import React from "react";

const Testimonialcard = ({
  name = "",
  rating = 5,
  review = "I really enjoyed working with Crescentic Digital. He was easy to work with, communicated clearly, and delivered quality work.",
  logo = null,
  logoAlt = "Client logo",
  className = "",
  website,
}) => {
  const defaultLogoText = "Dr. Shayna";
  const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));

  return (
    <div className={` w-full max-w-[700px] h-full m ${className}`}>
      <div className="flex h-full lg:min-h-[360px] w-full flex-col items-center justify-center rounded-[32px] border border-[#555] bg-white px-2 md:px-5 py-4 text-center">
        {/* Client Name */}
        <h3 className="mb-1 text-[18px] lg:text-2xl font-bold text-[#ff6900]">
          {name || "Dr. Shayna"}
        </h3>

        {/* Star Rating */}
        {rating !== null && rating !== false && (
          <div
            className="mb-2 flex items-center justify-center gap-1  md:text-[28px] lg:text-[35px] leading-none text-[#ff6900]"
            aria-label={`${safeRating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, index) => (
              <span
                key={index}
                className={
                  index < safeRating ? "text-[#ff6900]" : "text-gray-300"
                }
              >
                ★
              </span>
            ))}
          </div>
        )}

        {/* Review */}
        {review && (
          <p className="mb-5 max-w-[560px] text-[14px] md:text-[16px] lg:text-[18px] font-semibold leading-[1.35] text-[#444]">
            “{review}”
          </p>
        )}

        {/* Client Logo */}
        {logo && (
          <img
            src={logo}
            alt={logoAlt || name || "Client logo"}
            // Low priority: stops React from adding a <link rel="preload">
            // for every logo in the page <head> (which competed with the
            // hero image), while the logos still load normally.
            fetchPriority="low"
            decoding="async"
            className={`mt-0 max-h-[40px] max-w-[80px] lg:max-h-[85px] lg:max-w-[140px] object-contain`}
          />
        )}
        <h5
          className={
            "text-[#8B8B8B] text-[14px] md:text-[18px] font-semibold mt-2 md:mt-4"
          }
        >
          {website}
        </h5>
      </div>
    </div>
  );
};

export default Testimonialcard;
