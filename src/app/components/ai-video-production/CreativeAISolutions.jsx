import Image from "next/image";
import Link from "next/link";

const videoSolutions = [
  {
    title: "AI Product Commercials",
    description:
      "Eye-catching product videos for e-commerce and paid campaigns.",
    image: "/imgs/ai-video-production/ai-product-commercials.webp",
    alt: "AI-generated product commercial with a pink beauty product",
  },
  {
    title: "AI Brand Films",
    description: "Cinematic storytelling that expresses your brand identity.",
    image: "/imgs/ai-video-production/all-brand-films.webp",
    alt: "Cinematic brand film featuring a modern architectural space",
  },
  {
    title: "Social Media Videos",
    description:
      "Short-form content for Instagram, TikTok, YouTube Shorts, and more.",
    image: "/imgs/ai-video-production/social-media-videos.webp",
    alt: "Social media video production and editing workstation",
  },
  {
    title: "Lifestyle & UGC-Style Videos",
    description: "Product-in-use scenes and creator-inspired content.",
    image: "/imgs/ai-video-production/life-style.webp",
    alt: "Lifestyle product video featuring a home interior",
  },
  {
    title: "AI Explainer Videos",
    description: "Simplify complex products, services, and concepts.",
    image: "/imgs/ai-video-production/ai-explainer.webp",
    alt: "Illustrated video player and digital technology graphics",
  },
  {
    title: "AI Videos Ads & Campaigns",
    description:
      "Creative variations for testing marketing messages and audiences.",
    image: "/imgs/ai-video-production/ai-video-ads.webp",
    alt: "Cinematic action advertisement featuring an outdoor athlete",
  },
];

export default function CreativeAISolutions() {
  return (
    <section
      className="relative isolate w-full overflow-hidden bg-white py-12 text-black   lg:px-0 lg:py-[60px]"
      style={{
        backgroundImage: `url("/imgs/3d-bg-3.png")`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5">
        {/* Section heading */}
        <div className="mb-8 sm:mb-10 lg:mb-[40px] " data-aos="fade-up">
          <h2 className="max-w-[548px] text-[30px] leading-[1.2] font-semibold sm:text-[36px] sm:leading-[1.25] lg:text-[40px] lg:leading-[50px]">
            Creative AI Video Solutions
            <br />
            for Every Brand
          </h2>

          <p
            className="mt-[10px] max-w-[486px] text-[14px] leading-[1.5] font-normal text-black sm:text-[16px] sm:leading-[23px] lg:text-[18px]"
            data-aos="fade-up"
          >
            From product ads to brand stories, we create high-quality AI videos
            that captivate your audience and drive results.
          </p>
        </div>

        {/* Video solutions grid */}
        <div
          className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-[72px]"
          data-aos="fade-up"
        >
          {videoSolutions.map((item) => (
            <article key={item.title} className="min-w-0">
              {/* Thumbnail */}
              <div className="relative aspect-[400/226] w-full overflow-hidden rounded-[8px] bg-gray-100 sm:rounded-[10px] lg:rounded-[12px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              {/* Card content */}
              <h3 className="mt-4 text-[18px] leading-[1.3] font-semibold sm:text-[20px] lg:mt-[24px] lg:text-[22px] lg:leading-[28px]">
                {item.title}
              </h3>

              <p className="mt-1 max-w-[372px] text-[14px] leading-[1.5] font-normal text-black sm:text-[16px] sm:leading-[23px] lg:text-[18px] lg:leading-[25px]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
        <Link
          href={"/services/ai-video-production#contact-section"}
          className="inline-block mx-auto mt-8 flex bg-orange-500 border px-9 rounded-full text-white  py-3 shadow w-max hover:bg-white hover:border-orange-500 hover:text-orange-500 transition duration-300 text-[16px] "
        >
          Let's Create
        </Link>
      </div>
    </section>
  );
}
