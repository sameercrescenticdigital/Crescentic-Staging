"use client";

import Image from "next/image";
import Link from "next/link";

const AiBanner = ({
  title = "Eskills Academy",
  subtitle = "",
  industry = "Industry: E-Learning / Online Education",
  platform,
  Multilingual,
  projectType,
  description = "Custom Web Development for Eskills Academy to Enhance Online Learning Experience.",
  imageSrc = "/imgs/case-study/case-study.png",
  ctaText1 = "Contact Us",
  ctaLink1 = "/contact#contact-section",
  ctaText2 = "Contact Us",
  ctaLink2 = "/contact#contact-section",
  imgWidth = 90,
  imgHeight = 90,
  subtitleStyle,
  btn1Style,
  btn2Style,
  // Button looks. Leave empty to keep the default buttons.
  //   btn1Variant="orange"    -> solid orange button
  //   btn2Variant="underline" -> plain white text link with an underline
  btn1Variant = "default",
  btn2Variant = "default",
  backgroundImage = "/imgs/ai-video-production/ai-banner.webp",
  // Optional background fit (leave empty to keep the old behaviour):
  //   bgCover    -> desktop: the picture fills the whole banner;
  //                 tablet/mobile: the picture is shown as a normal image
  //                 next to the text, so the text stays easy to read
  //                 (only when there is no imageSrc; with an imageSrc,
  //                 the picture stays a background on all screen sizes
  //                 and imageSrc shows on top of it)
  //   bgPosition -> which part of the picture stays in view on desktop,
  //                 e.g. "right center"
  //   bgPositionMobile -> same, but for mobile/tablet (under 1024px),
  //                 e.g. "center". Leave empty to use bgPosition everywhere.
  //   bgOverlay  -> desktop: dark shade on the left, behind the text
  //   bgDarken   -> even black layer over the background picture, from
  //                 0 (none) to 1 (fully black), e.g. bgDarken={0.5}.
  //                 With bgCover it is desktop only, like the picture.
  bgCover = false,
  bgPosition,
  bgPositionMobile,
  bgOverlay = false,
  bgDarken = 0,
}) => {
  const darken = Number(bgDarken) > 0 ? Math.min(Number(bgDarken), 1) : 0;
  // Content sits above the background layers when any of them is used.
  const layered = bgCover || darken > 0;
  // With bgCover + imageSrc the picture stays a background on every screen
  // size (mobile included); without imageSrc it is desktop only as before.
  const bgShow = bgCover && imageSrc ? "block" : "hidden lg:block";
  // Separate mobile/tablet background position (only when bgPositionMobile
  // is set; otherwise the old inline backgroundPosition is used).
  const posClass = bgPositionMobile
    ? "[background-position:var(--bg-pos-m)] lg:[background-position:var(--bg-pos)]"
    : "";
  const posStyle = (desktopDefault) =>
    bgPositionMobile
      ? { "--bg-pos-m": bgPositionMobile, "--bg-pos": bgPosition || desktopDefault }
      : bgPosition || desktopDefault !== "0% 0%"
        ? { backgroundPosition: bgPosition || desktopDefault }
        : {};
  const btn1Classes =
    btn1Variant === "orange"
      ? "inline-block bg-[#ff7200] border border-[#ff7200] px-9 rounded-[4px] text-white py-3 shadow w-max hover:bg-white hover:border-white hover:text-black transition duration-300 text-[16px]"
      : "inline-block bg-white border px-9 rounded-[4px] text-black  py-3 shadow w-max hover:bg-orange-500 hover:border-orange-500 hover:text-white transition duration-300 text-[16px]";

  const btn2Classes =
    btn2Variant === "underline"
      ? "inline-block self-start sm:self-center text-white underline underline-offset-4 decoration-1 py-3 sm:px-4 w-max hover:text-orange-500 transition duration-300 text-[16px]"
      : "inline-block bg-transparent border px-9 rounded-[4px] text-white  py-3 shadow w-max hover:bg-orange-500 hover:border-orange-500 hover:text-white transition duration-300 text-[16px]";

  return (
    <section
      className={`bg-gray-900 text-white py-24 ${layered ? "relative overflow-hidden" : ""}${!bgCover && posClass ? ` ${posClass}` : ""}`}
      style={
        bgCover
          ? undefined
          : {
            backgroundImage: `url('${backgroundImage}')`,
            ...posStyle("0% 0%"),
          }
      }
    >
      {bgCover && (
        // Desktop only: the picture fills the banner
        <div
          className={`absolute inset-0 ${bgShow} bg-no-repeat bg-cover ${posClass}`}
          style={{
            backgroundImage: `url('${backgroundImage}')`,
            ...posStyle("center"),
          }}
          aria-hidden="true"
        ></div>
      )}
      {bgCover && bgOverlay && (
        // Desktop only: dark on the left (behind the text), clear on the right
        <div
          className={`absolute inset-0 ${bgShow} bg-gradient-to-r from-black/80 via-black/40 to-transparent`}
          aria-hidden="true"
        ></div>
      )}
      {darken > 0 && (
        // Optional even dark layer over the background picture
        <div
          className={`absolute inset-0 bg-black ${bgCover ? bgShow : ""}`}
          style={{ opacity: darken }}
          aria-hidden="true"
        ></div>
      )}
      <div className={`max-w-[1280px] pt-20 mx-auto px-4 ${layered ? "relative z-10" : ""}`}>
        <div className="flex flex-col-reverse sm:flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Text Section */}
          <div className="lg:w-2/4 w-full" data-aos="fade-right">
            {
              subtitle && (
                <h6 className={`uppercase text-white tracking-wide mb-2  md:text-lg ${subtitleStyle}`}>
                  {subtitle}
                </h6>

              )
            }

            <h1 className="text-[32px] leading-tight lg:text-5xl font-bold mb-3">{title}</h1>
            <p className="mt-2 text-lg font-semibold">{industry}</p>
            {platform ? (
              <p className="mt-2 text-lg font-semibold">{platform}</p>
            ) : null}
            {projectType ? (
              <p className="mt-2 text-lg font-semibold">{projectType}</p>
            ) : null}

            {Multilingual ? (
              <p className="mt-2 text-lg font-semibold">{Multilingual}</p>
            ) : null}

            {/* description can be plain text, or text with links, e.g.
                description={<>Read our <Link href="/case-studies">case studies</Link> to learn more.</>}
                Links inside it are shown in orange with an underline. */}
            <p className="mt-2 text-lg mb-4 [&_a]:text-[#ff7200] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-white [&_a]:transition">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              {ctaText1 && (
                <Link
                  href={ctaLink1}
                  className={`${btn1Classes} ${btn1Style || ""}`}
                >
                  {ctaText1}
                </Link>
              )}

              {ctaText2 && (
                <Link
                  href={ctaLink2}
                  className={`${btn2Classes} ${btn2Style || ""}`}
                >
                  {ctaText2}
                </Link>
              )}
            </div>
          </div>

          {/* Tablet/mobile only: the banner picture as a normal image.
              Skipped when imageSrc is given, so only that image shows. */}
          {bgCover && !imageSrc && (
            <div className="lg:hidden w-full" data-aos="fade-up">
              <Image
                src={backgroundImage}
                width={2400}
                height={1024}
                sizes="100vw"
                className="w-full h-auto rounded-xl"
                alt={`${title} Hero Image`}
                priority
              />
            </div>
          )}

          {/* Right Image Section (skipped when no imageSrc is given) */}
          {imageSrc && (
            <div
              className="lg:w-2/4 w-full text-center lg:text-center"
              data-aos="fade-left"
            >

              <Image
                src={imageSrc}
                width={imgWidth}
                height={imgHeight}
                className="rounded object-cover inline-block"
                alt={`${title} Hero Image`}
                // Hero image at the top of the page: load it right away
                // instead of lazily (it is usually the largest thing on screen).
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AiBanner;
