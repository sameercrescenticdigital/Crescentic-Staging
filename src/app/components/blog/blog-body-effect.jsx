"use client";

import { useEffect } from "react";

export default function BlogBodyEffect() {
  useEffect(() => {
    document.body.classList.add("blog-body");

    return () => {
      document.body.classList.remove("blog-body");
    };
  }, []);

  return null;
}
