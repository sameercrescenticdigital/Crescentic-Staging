import TypewriterText from "../typewriter-text/TypewriterText"; // make sure path is correct
import Image from "next/image";
import Link from "next/link";

const ServicesBanner = ({
  bgImage = "/imgs/contact/contact-bg.webp",
  heading = "Let’s get in touch and make things happen.",
  paragraph = `Ready to connect? ...`,
  buttonText = "Let’s Get Started",
  buttonLink = "#contact-section",
  imageSrc = "/imgs/contact/contact-main.png",
  imageAlt = "Contact Image",
  useTypewriter = false,
  overlay = true,
}) => {
  return (
    <section
      className="relative w-full overflow-hidden py-44 bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      {overlay && 
      <div className="absolute inset-0 bg-black/90 z-10"></div>
      }

      <div className="relative z-20 max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center text-white">
        <div className="w-full md:w-1/2 mb-10 md:mb-0" data-aos="zoom-in-right">
          {/* 👇 Conditionally use typewriter */}
          <h1 className="text-[32px] leading-tight md:text-5xl font-bold mb-4">
            {useTypewriter ? (
              <>
                {/* Full heading in the page HTML for Google and screen
                    readers (the typing effect only fills in after load).
                    Hidden visually, so the page looks exactly the same. */}
                <span className="sr-only">{heading}</span>
                <span aria-hidden="true">
                  <TypewriterText text={heading} />
                </span>
              </>
            ) : (
              heading
            )}
          </h1>

          <p className="text-lg md:text-xl max-w-2xl">{paragraph}</p>

          <Link
            href={buttonLink}
            className="inline-block bg-transparent border mt-6 border-white text-white px-6 py-3 rounded font-medium hover:bg-orange-600 hover:text-white hover:border-orange-600 transition"
          >
            {buttonText}
          </Link>
        </div>

        {imageSrc && (
          <div className="w-full md:w-1/2 flex justify-center md:justify-end" data-aos="zoom-in-left">
            {/* Hero image at the top of the page (the largest thing on a
                phone screen): load it right away instead of lazily. */}
            <Image src={imageSrc} alt={imageAlt} width={400} height={400} priority />
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesBanner;
