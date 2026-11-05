"use client";
import React from "react";

const AntiSpamPolicy = () => {
  const sections = [
    {
      title: "1. Consent-First Communications",
      content:
        "We do not believe in reaching out uninvited. All outbound marketing communications must go strictly to individuals who have directly engaged with us or provided express consent to receive our messages.",
      points: [
        "No shortcuts: Purchasing lead lists, scraping websites, or running emails through bulk verification tools does not count as consent.",
        "Complete transparency: Every marketing message from our team must clearly identify Crescentic Digital as the sender, use accurate subject lines, and never mask or disguise sender domain details.",
      ],
    },
    {
      title: "2. Effortless Opt-Outs",
      content:
        "We respect your inbox. If you no longer wish to hear from us, opting out should take seconds.",
      points: [
        "Every promotional email includes a direct, one-click unsubscribe link.",
        "Replying directly to any email with a request to be removed is treated as an immediate unsubscribe request.",
        "Once a recipient opts out, their contact details are globally suppressed across all internal accounts, secondary platforms, and vendor sequences.",
      ],
    },
    {
      title: "3. Standards for Partners & Third Parties",
      content:
        "Any agency, freelancer, or contractor representing Crescentic Digital is held to our exact standards. We strictly prohibit our partners from:",
      points: [
        "Using purchased, aggregated, or scraped contact databases.",
        "Obscuring header data, routing information, or originating domains.",
        "Attempting to re-engage recipients who have previously opted out.",
      ],
    },
    {
      title: "4. Enforcement & Compliance",
      content:
        "We treat deliverability and compliance as top priorities. If an outbound channel or sequence is flagged for improper sending practices:",
      points: [
        "All sending operations on the affected infrastructure are frozen immediately.",
        "We conduct a root-cause audit covering our list sources, sender infrastructure, and compliance controls.",
        "Outreach is only resumed once the issue is rectified and verified.",
      ],
    },
    {
      title: "5. Reporting Unsolicited Messages",
      content:
        "If you have received an unwanted or suspicious message referencing Crescentic Digital or one of our domains, please let us know so we can investigate and remove your address immediately.",
      points: [
        <>
          Website: Visit{" "}
          <a
            href="https://crescenticdigital.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline hover:text-gray-400 transition-colors"
          >
            crescenticdigital.com
          </a>{" "}
          to access our direct contact channels.
        </>,
        <>
          What to include: Please provide the sending address, the date/time
          received, and the raw email headers (if available) so our technical
          team can trace the source accurately.
        </>,
      ],
    },
  ];

  return (
    <div className="py-32 text-white bg-black">
      <div className="max-w-7xl mx-auto text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-10" data-aos="fade-up">
          Anti-Spam Policy
        </h1>

        <p className="text-lg text-gray-300" data-aos="fade-up">
          At Crescentic Digital, we believe genuine business relationships start
          with mutual respect. We maintain a zero-tolerance stance against
          unsolicited bulk email (spam) across all of our operations, web
          properties, and brand communications.
        </p>

        <p className="text-base text-gray-400 mt-6" data-aos="fade-up">
          This policy applies across our entire organization, including
          employees, contractors, operating partners, and any third-party
          marketing services acting on our behalf.
        </p>
      </div>

      <div className="max-w-7xl mx-auto mt-12 px-4">
        {sections.map((section, idx) => (
          <div className="mb-8" key={idx}>
            <h4 className="text-xl font-semibold mb-3" data-aos="fade-up">
              {section.title}
            </h4>

            <p className="text-base text-gray-300 mb-4" data-aos="fade-up">
              {section.content}
            </p>

            {section.points && (
              <ul
                className="list-disc pl-6 space-y-3 text-base text-gray-300"
                data-aos="fade-up"
              >
                {section.points.map((point, pointIdx) => (
                  <li key={pointIdx}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AntiSpamPolicy;
