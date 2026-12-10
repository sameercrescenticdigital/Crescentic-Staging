"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/*
  Hero background for the home page.
  - The poster image (stage-bg.png) is rendered by next/image with `priority`,
    so Next.js serves an optimized WebP and preloads it (fast LCP).
  - The background video is only created AFTER the page has fully loaded,
    so its download does not compete with the hero image and text.
*/
export default function HeroVideo() {
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    let idleId;
    let timeoutId;

    const startVideo = () => {
      if ("requestIdleCallback" in window) {
        // Wait until the browser is free (max 2 seconds)
        idleId = window.requestIdleCallback(() => setLoadVideo(true), {
          timeout: 2000,
        });
      } else {
        // Safari fallback
        timeoutId = setTimeout(() => setLoadVideo(true), 200);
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

      {loadVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source
            src="/videos/compressed/optimized-video.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      )}
    </>
  );
}
