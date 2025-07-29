// app/components/global-components/AOSInitializer.js
"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AOSInitializer = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 0,
      once: false,
      mirror: true,
    });

    const timeout = setTimeout(() => {
      AOS.refresh();
    }, 300);

    const observer = new MutationObserver(() => {
      AOS.refreshHard();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, []);

  return null;
};

export default AOSInitializer;
