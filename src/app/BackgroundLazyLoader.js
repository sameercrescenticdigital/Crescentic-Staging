"use client";
import { useEffect } from "react";

export default function BackgroundLazyLoader() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-lazy-bg]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const bg = el.getAttribute("data-lazy-bg");
            el.style.backgroundImage = `url(${bg})`;
            observer.unobserve(el);
          }
        });
      },
      { rootMargin: "300px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null; // nothing to render
}
