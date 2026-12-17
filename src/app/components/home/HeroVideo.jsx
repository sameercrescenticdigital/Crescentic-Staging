"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const VIDEO_SRC = "/videos/compressed/optimized-video.mp4";

/*
  Hero background for the home page.
  - The poster image (stage-bg.png) is rendered by next/image with `priority`,
    so Next.js serves an optimized WebP and preloads it (fast LCP).
  - The <video> tag is in the server HTML (so Google can find the video),
    but with preload="none" and no autoPlay it downloads nothing until we
    call play() AFTER the page has fully loaded, so its download does not
    compete with the hero image and text.
  - Until it plays, the video is transparent and the poster image shows.
*/
export default function HeroVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    let idleId;
    let timeoutId;

    const playVideo = () => {
      const video = videoRef.current;
      if (!video) return;
      video.muted = true; // required for autoplay in all browsers
      video.play().catch(() => {});
    };

    const startVideo = () => {
      if ("requestIdleCallback" in window) {
        // Wait until the browser is free (max 2 seconds)
        idleId = window.requestIdleCallback(playVideo, { timeout: 2000 });
      } else {
        // Safari fallback
        timeoutId = setTimeout(playVideo, 200);
      }
    };

    if (document.readyState === "complete") {
      startVideo(); // page already loaded
    } else {
      window.addEventListener("load", startVideo); // wait for page load
    }

    return () => {
      window.removeEventListener("load", startVideo);
      if (idleId && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      {/* Poster image: always rendered underneath, so there is no flash
          while the video starts. */}
      <Image
        src="/imgs/stage-bg.png"
        alt="Crescentic Digital hero background"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center z-0"
      />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        width={1920}
        height={1080}
        title="Crescentic Digital website design showreel"
        aria-label="Crescentic Digital website design showreel"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "Crescentic Digital Website Design Showreel",
            description:
              "A short showreel of websites designed and built by Crescentic Digital, shown on laptop screens.",
            thumbnailUrl:
              "https://www.crescenticdigital.com/imgs/home-hero-video-thumb.webp",
            uploadDate: "2025-08-11T00:00:00+05:00",
            contentUrl: `https://www.crescenticdigital.com${VIDEO_SRC}`,
            duration: "PT17S",
          }),
        }}
      />
    </>
  );
}
