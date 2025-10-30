"use client";

import React, { useEffect, useState } from "react";

const BlogPopupForm = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Only show popup on /blog
    if (window.location.pathname === "/blog") {
      const timer = setTimeout(() => setShowPopup(true), 2000); // delay 2s
      return () => clearTimeout(timer);
    }
  }, []);

  if (!showPopup) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={() => setShowPopup(false)} // close when background clicked
    >
      <div
        className="relative rounded-2xl shadow-xl w-[90%] max-w-3xl p-4" style={{ backgroundColor: "#212121FF" }}
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {/* Close button */}
        <button
          onClick={() => setShowPopup(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl"
        >
          &times;
        </button>

        {/* Iframe embed */}
        <iframe
          src="https://api.leadconnectorhq.com/widget/form/KETahKTf425nS7gQPcKN"
          style={{
            width: "100%",
            height: "600px",
            border: "none",
            borderRadius: "8px",
          }}
          id="inline-KETahKTf425nS7gQPcKN"
          data-layout='{"id":"INLINE"}'
          data-trigger-type="alwaysShow"
          data-activation-type="alwaysActivated"
          data-form-name="Newsletter opt-in"
          data-form-id="KETahKTf425nS7gQPcKN"
          title="Newsletter opt-in"
        ></iframe>

        {/* Script loader */}
        <script src="https://link.msgsndr.com/js/form_embed.js"></script>
      </div>
    </div>
  );
};

export default BlogPopupForm;
