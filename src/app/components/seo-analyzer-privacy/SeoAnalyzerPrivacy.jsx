"use client";
import React from "react";

const SeoAnalyzerPrivacy = () => {
  const sections = [
    {
      title: "Information the extension uses",
      content:
        "When you open the extension, it reads the active webpage's URL and selected information such as its title, metadata, headings, image alt attributes, links, and structured data. It uses this information to display SEO findings, award points, and generate a report when requested. The audit stays in memory while the popup is open. Crescentic Digital does not receive or retain the audit. The extension has no account, tracking, telemetry, or analytics.",
    },
    {
      title: "Optional network checks",
      content: (
        <>
          When you select{" "}
          <strong className="text-white">Check headers and links</strong>, your
          browser sends HTTPS HEAD requests to the origin of the audited page to
          inspect response headers and eligible internal link statuses. These
          requests omit credentials and the referrer. Query-string URLs and
          external targets are skipped, and redirects are not followed. The
          visited site and its infrastructure may observe these requests and
          handle them under their own privacy practices. A batch already
          requested can finish after the popup closes.
        </>
      ),
    },
    {
      title: "Exports and user control",
      content:
        "If you export a report, Chrome saves an HTML or JSON file to your device. The file can contain the audited page's origin and path, selected page evidence, and optional HEAD results. The reported page address omits URL queries and fragments. Response headers and other evidence may still contain sensitive information. You can delete or share it using your own file controls. Closing the popup clears the in-memory audit. The extension uses no persistent host access or background browsing history collection.",
    },
    {
      title: "Limited Use",
      content:
        "Crescentic Digital's use of information handled by the extension adheres to the Chrome Web Store User Data Policy, including its Limited Use requirements. The extension uses the information only to provide the page audit, optional network results, and requested exports.",
    },
    {
      title: "Contact",
      content: (
        <>
          For questions about this policy, contact Crescentic Digital at{" "}
          <a
            href="mailto:sales@crescenticdigital.com"
            className="text-white underline hover:text-gray-400 transition-colors"
          >
            sales@crescenticdigital.com
          </a>
          .
        </>
      ),
    },
  ];

  return (
    <div className="py-32 text-white bg-black">
      <div className="max-w-7xl mx-auto text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-10" data-aos="fade-up">
          Crescentic SEO Analyzer Privacy Policy
        </h1>
        <p className="text-lg text-gray-300" data-aos="fade-up">
          Crescentic Digital provides Crescentic SEO Analyzer to help users
          audit the on-page SEO of the active Chrome tab.
        </p>
      </div>

      <div className="max-w-7xl mx-auto mt-12 px-4">
        {sections.map((section, idx) => (
          <div className="mb-8" key={idx}>
            <h2 className="text-xl font-semibold mb-2" data-aos="fade-up">
              {section.title}
            </h2>
            <p className="text-base text-gray-300" data-aos="fade-up">
              {section.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeoAnalyzerPrivacy;
