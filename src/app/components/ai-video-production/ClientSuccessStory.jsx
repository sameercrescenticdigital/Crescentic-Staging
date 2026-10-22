"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

const story = {
  category: "Client success stories",
  title: "Elevate Beauty Brand with AI-Generated Video Campaign",
  description:
    "We created a cinematic AI video campaign for a premium skincare brand, showcasing their products in a luxurious, story-driven visual experience.",
  challenge:
    "Stand out in a competitive market with high-quality production on a limited budget and timeline.",
  solution:
    "Stand out in a competitive market with high-quality production on a limited budget and timeline.",
  deliverables: [
    "30-second video ad",
    "15-second social variations",
    "Multiple aspect ratios",
  ],
};

const results = [
  { value: "+124%", label: "Engagement Rate" },
  { value: "+68%", label: "Video Views" },
  { value: "+52%", label: "Brand Recall" },
];

export default function ClientSuccessStory() {
  return (
    <section className="w-full bg-white px-5 py-12 text-[#000] lg:py-[65px]">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-stretch gap-8 sm:gap-10 lg:grid-cols-[minmax(0,445px)_minmax(0,1fr)] lg:gap-[38px]">
        {/* Campaign image */}
        <div
          className="relative mx-auto aspect-[1/0.85] w-full  overflow-hidden rounded-[7px]  lg:mx-0  lg:aspect-auto"
          data-aos="fade-left"
        >
          <Image
            src="/imgs/ai-video-production/client-stories-ai-video.webp"
            alt="Dreamlike luxury skincare campaign with pastel clouds and beauty products"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1023px) 80vw, 445px"
            className="object-cover object-center"
          />
        </div>

        {/* Case study content */}
        <div className="flex min-w-0 flex-col" data-aos="fade-right">
          <p className="mb-[7px] text-[16px] leading-[1.4] font-semibold  text-[#222222] lg:text-[21px]">
            {story.category}
          </p>

          <h2 className="mb-[10px] max-w-[790px] leading-[1.12] font-bold text-[30px] lg:text-[40px]">
            Elevate Beauty Brand with
            <br className="hidden lg:block" /> AI-Generated Video Campaign
          </h2>

          <p className="max-w-[620px] text-[16px] leading-[1.5] font-normal text-[#000] lg:text-[18px] lg:leading-[1.45]">
            {story.description}
          </p>

          {/* Challenge, solution and deliverables */}
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[36px] lg:grid-cols-[1fr_1fr_0.9fr] lg:gap-4">
            <div>
              <h3 className="mb-[5px] text-[16px] leading-[1.3] font-bold lg:text-[18px]">
                The Challenge
              </h3>
              <p className="text-[16px] leading-[1.45] text-[#000]">
                {story.challenge}
              </p>
            </div>

            <div>
              <h3 className="mb-[5px] text-[16px] leading-[1.3] font-bold lg:text-[18px]">
                Our Solution
              </h3>
              <p className="max-w-[235px] text-[16px] leading-[1.45] text-[#000]">
                {story.solution}
              </p>
            </div>

            <div>
              <h3 className="mb-[5px] text-[16px] leading-[1.3] font-bold lg:text-[18px]">
                Deliverables
              </h3>

              <ul className="space-y-[3px] text-[16px] leading-[1.4] text-[#000]">
                {story.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span aria-hidden="true">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Results panel */}
          <div className="mt-7 flex-col sm:flex-row rounded-[7px] bg-[#f0f0f0] px-5 py-5 sm:px-6 lg:mt-[25px] lg:px-[26px] lg:py-[25px] flex items-center justify-between gap-3 xl:gap-14">
            <div className="flex flex-col w-full">
              <h3 className="mb-4 text-[16px] leading-[1.3] font-bold lg:mb-[18px] lg:text-[18px]">
                Results (Concept Project)
              </h3>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="flex justify-between w-full">
                  {results.map((result) => (
                    <div key={result.label} className="min-w-0">
                      <p className="mb-[5px] text-[16px] leading-[1.2] font-bold lg:text-[18px]">
                        {result.value}
                      </p>
                      <p className="text-[16px] leading-[1.4] text-[#000]">
                        {result.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* <a
              href="/case-studies/beauty-brand"
              className="inline-flex min-h-[38px] w-fit shrink-0 items-center justify-center gap-2 rounded-[3px] border border-[#000] bg-transparent px-3 text-[16px] font-medium text-[#000] transition-colors hover:border-orange-500 hover:bg-orange-500 hover:text-white sm:min-h-[40px] lg:min-h-[42px] lg:px-[14px] lg:text-[14px]"
            >
              View Full Case Study
              <ArrowRight
                className="h-3 w-3"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </a> */}
          </div>
        </div>
      </div>
    </section>
  );
}
