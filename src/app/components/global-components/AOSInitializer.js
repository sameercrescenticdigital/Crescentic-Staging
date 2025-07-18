// app/components/global-components/AOSInitializer.js
"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AOSInitializer = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 80, // 👈 Adjust this value to trigger animation sooner
    });
  }, []);

  return null;
};

export default AOSInitializer;
