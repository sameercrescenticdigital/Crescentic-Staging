'use client';
import React from "react";

const PrivacyPolicyContent = () => {
  const sections = [
    {
      title: "Privacy First",
      content:
        "Our team at Crescentic Digital carefully maintains strict privacy rules to ensure that your sensitive data is kept secure, safe and properly managed. We always treat your website with the greatest respect, privacy and honesty.",
    },
    {
      title: "Detailed Purpose Notification",
      content:
        "To keep you completely updated, in control and engaged at all times, we will always tell you why we are collecting your private data, either before or at the point of collection.",
    },
    {
      title: "Utilization In Line with Goal",
      content:
        "We never accept and implement private data for goals other than those defined in our mission statement. However, we use it to advance our business goals and services.",
    },
    {
      title: "No Sharing Without Permission",
      content:
        "We never give out your private information. The only alternative is if we are required to by law. This provides you peace of mind and keeps us within the law.",
    },
    {
      title: "Consent-Based & Legal Collection",
      content:
        "We only use legal methods to gather personal data. We always get your full authorization or keep you updated. This enables us to stick by all regulations and earn your trust at every turn.",
    },
    {
      title: "Removing Inaccurate or Irrelevant Data",
      content:
        "Any private data that is old, inaccurate, unnecessary or against privacy regulation is deleted. This decreases the amount of data which is stored and is no longer relevant and helps you preserve accurate information.",
    },
    {
      title: "Safety From Dangers",
      content:
        "We use powerful safety methods to secure your data. This prevents unknown people from hurting, stealing, losing or altering it. Your private data is always kept safe and secure.",
    },
  ];

  return (
    <div className="py-32 text-white bg-black">
      <div className="max-w-7xl mx-auto text-center px-4">
        <h1
          className="text-4xl md:text-5xl font-bold mb-10"
          data-aos="fade-up"
        >
          Privacy Policy
        </h1>
        <p
          className="text-lg text-gray-300"
          data-aos="fade-up"
        >
          At Crescentic Digital, we are committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy outlines how we collect, use, and protect your information when you interact with our services.
        </p>
      </div>

      <div className="max-w-7xl mx-auto mt-12 px-4">
        {sections.map((section, idx) => (
          <div className="mb-8" key={idx}>
            <h4
              className="text-xl font-semibold mb-2"
              data-aos="fade-up"
            >
              {section.title}
            </h4>
            <p
              className="text-base text-gray-300"
              data-aos="fade-up"
            >
              {section.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrivacyPolicyContent;
