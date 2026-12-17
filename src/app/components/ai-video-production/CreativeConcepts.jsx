"use client";

import React, { useEffect, useRef, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const projects = [
  {
    title: "1010 Sleep Brand Commercial",
    category: "Sleep & Wellness",
    type: "Product Commercial",
    thumbnail: "/imgs/ai-video-production/1010sleep-thumb.webp",
    video: "/videos/ai-video-page/1010sleep-video.mp4",
  },
  {
    title: "Chicken Fly Brand Film",
    category: "Food",
    type: "Brand Film",
    thumbnail: "/imgs/ai-video-production/chicken-fly.webp",
    video: "/videos/ai-video-page/chicken-fly-video.mp4",
  },
  {
    title: "Koyla Brand Commercial",
    category: "Food & Beverage",
    type: "Product Commercial",
    thumbnail: "/imgs/ai-video-production/koyla.webp",
    video: "/videos/ai-video-page/koyla-video.mp4",
  },
  {
    title: "Olaroma Product Commercial",
    category: "Home & Fragrance",
    type: "Product Video",
    thumbnail: "/imgs/ai-video-production/olaroma.webp",
    video: "/videos/ai-video-page/olaroma-video.mp4",
  },
  {
    title: "Sneaker Brand Film",
    category: "Fashion & Footwear",
    type: "Brand Film",
    thumbnail: "/imgs/ai-video-production/sneaker.webp",
    video: "/videos/ai-video-page/sneaker-video.mp4",
  },
  {
    title: "Thread Mug Product Video",
    category: "Lifestyle",
    type: "Product Commercial",
    thumbnail: "/imgs/ai-video-production/thread-mug.webp",
    video: "/videos/ai-video-page/threadmug-video.mp4",
  },
];

export default function CreativeConcepts() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const previewRefs = useRef({});
  const autoplayRef = useRef(null);
  const modalVideoRef = useRef(null);

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    mode: "snap",
    slides: {
      perView: 4,
      spacing: 18,
    },
    breakpoints: {
      "(max-width: 1023px)": {
        slides: {
          perView: 2,
          spacing: 14,
        },
      },
      "(max-width: 639px)": {
        slides: {
          perView: 1,
          spacing: 12,
        },
      },
    },
    slideChanged(instance) {
      setCurrentSlide(instance.track.details.rel);
    },
  });

  // Infinite autoplay: advance every 3 seconds.
  // Pause while the user hovers, focuses, or interacts with the slider.
  useEffect(() => {
    if (isPaused || activeVideo) {
      clearInterval(autoplayRef.current);
      return;
    }

    autoplayRef.current = setInterval(() => {
      slider.current?.next();
    }, 3000);

    return () => clearInterval(autoplayRef.current);
  }, [slider, isPaused, activeVideo]);

  // Stop preview videos when the component unmounts.
  useEffect(() => {
    return () => {
      clearInterval(autoplayRef.current);

      Object.values(previewRefs.current).forEach((video) => {
        if (video) {
          video.pause();
          video.removeAttribute("src");
          video.load();
        }
      });
    };
  }, []);

  // Lock background scrolling and support Escape for the popup.
  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  const playPreview = (index) => {
    const video = previewRefs.current[index];
    if (!video) return;

    video.play().catch(() => {});
  };

  const stopPreview = (index) => {
    const video = previewRefs.current[index];
    if (!video) return;

    video.pause();

    try {
      video.currentTime = 0;
    } catch {}
  };

  const stopAllPreviews = () => {
    Object.values(previewRefs.current).forEach((video) => {
      if (!video) return;

      video.pause();

      try {
        video.currentTime = 0;
      } catch {}
    });
  };

  const openVideo = (project) => {
    stopAllPreviews();
    setIsPaused(true);
    setActiveVideo(project);
  };

  const closeVideo = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }

    setActiveVideo(null);
    setIsPaused(false);
  };

  return (
    <section className="relative overflow-hidden bg-black py-[60px] text-white">
      {/* Video schema (VideoObject) for the 1010 Sleep video */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "1010 Sleep Brand Commercial",
            description:
              "An AI-produced product commercial for the sleep and wellness brand 1010 Sleep, created by Crescentic Digital.",
            thumbnailUrl:
              "https://www.crescenticdigital.com/imgs/ai-video-production/1010sleep-thumb.webp",
            uploadDate: "2026-10-22T21:40:32+05:00",
            contentUrl:
              "https://www.crescenticdigital.com/videos/ai-video-page/1010sleep-video.mp4",
            duration: "PT10S",
          }),
        }}
      />

      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url("/imgs/ai-video-production/creative-concepts-bg.webp")',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5">
        {/* Header */}
        <header className="mb-7 text-center">
          <h2
            className="text-[30px] font-semibold leading-tight lg:text-[40px]"
            data-aos="fade-up"
          >
            Creative Concepts to Cinematic Visuals
          </h2>

          <p
            className="mx-auto mt-2 max-w-[800px] text-[16px] leading-[1.5] text-white/80 lg:text-[18px]"
            data-aos="fade-up"
          >
            Explore cinematic AI videos, product commercials, brand films, and
            creative visuals designed to capture attention and elevate your
            brand.
          </p>
        </header>

        {/* Infinite autoplay slider */}
        <div
          className="relative"
          data-aos="fade-up"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div ref={sliderRef} className="keen-slider">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="keen-slider__slide min-w-0"
              >
                {/* Video thumbnail and hover preview */}
                <button
                  type="button"
                  onClick={() => openVideo(project)}
                  onMouseEnter={() => playPreview(index)}
                  onMouseLeave={() => stopPreview(index)}
                  onFocus={() => playPreview(index)}
                  onBlur={() => stopPreview(index)}
                  aria-label={`Watch ${project.title}`}
                  className="group relative block aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#202020] text-left"
                >
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} video thumbnail`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <video
                    ref={(element) => {
                      previewRefs.current[index] = element;
                    }}
                    src={project.video}
                    poster={project.thumbnail}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />

                  {/* Overlay */}
                  <span className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/25" />

                  {/* Play icon */}
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-black/35 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black sm:h-14 sm:w-14">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="ml-1 h-5 w-5 sm:h-6 sm:w-6"
                        aria-hidden="true"
                      >
                        <path d="M7 4.5v15l12-7.5z" />
                      </svg>
                    </span>
                  </span>

                  {/* Category */}
                  <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-xs font-medium backdrop-blur-md">
                    {project.category}
                  </span>

                  {/* Bottom gradient */}
                  <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
                </button>

                {/* Project information */}
                <div className="pt-3">
                  <h3 className="truncate text-[17px] font-medium leading-snug lg:text-[19px]">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-sm text-[#A6A6A6]">
                    {project.category}
                    <span className="mx-1.5">·</span>
                    {project.type}
                  </p>

                  <button
                    type="button"
                    onClick={() => openVideo(project)}
                    className="mt-2 inline-flex items-center gap-2 text-sm text-white/90 transition-colors hover:text-white"
                  >
                    Watch Video
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Slider navigation */}
          <div className="mt-7 flex items-center justify-between">
            <p className="text-xs text-white/50">
              {String(currentSlide + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => slider.current?.prev()}
                aria-label="Previous videos"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-black"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => slider.current?.next()}
                aria-label="Next videos"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-black"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14m-7-7 7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Video popup modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeVideo}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeVideo}
              aria-label="Close video"
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-2xl text-white transition-colors hover:bg-white hover:text-black sm:-right-12 sm:top-0"
            >
              ×
            </button>

            <video
              key={activeVideo.video}
              ref={modalVideoRef}
              src={activeVideo.video}
              poster={activeVideo.thumbnail}
              autoPlay
              controls
              playsInline
              className="max-h-[80vh] w-full rounded-lg bg-black object-contain"
            />

            <div className="pt-4">
              <h3 className="text-lg font-semibold sm:text-xl">
                {activeVideo.title}
              </h3>

              <p className="mt-1 text-sm text-white/60">
                {activeVideo.category} · {activeVideo.type}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
