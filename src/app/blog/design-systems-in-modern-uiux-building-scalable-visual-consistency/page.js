import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
/* eslint-disable react/no-unescaped-entities */
import MiniForm from "@/app/components/mini-form/miniform";
import Link from "next/link";
import Image from "next/image";
import BlogDetailBanner from "@/app/components/global-components/blog-banner/blogDetailPage";
import React from "react";
import BlogInnerRightSide from "@/app/components/blog/BlogInnerRightSide/BlogInnerRightSide";
import ArticleSchema from "@/app/components/global-components/article-schema/ArticleSchema";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/blog/design-systems-in-modern-uiux-building-scalable-visual-consistency" },
  title: "Scalable ui/ux Design Systems for Modern Products",
  description:
    " Build scalable ui/ux systems with design tokens, typography, reusable components, and consistent workflows for modern digital products.",
  alternates: {
    canonical:
      "https://www.crescenticdigital.com/blog/design-systems-in-modern-uiux-building-scalable-visual-consistency",
  },
  keywords:
    "ui/ux,Design Systems ,Typography,Design Tokens,designers,enterprise applications ",
};

export default function BlogInner() {
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/blogs/design-systems-in-modern-uiux-building-scalable-visual-consistency.png" />
      <BlogDetailBanner
        title="Design Systems in Modern UI/UX: Building Scalable Visual Consistency

"
        description=""
        imagePath="/imgs/blogs/design-systems-in-modern-uiux-building-scalable-visual-consistency.png"
        link="#blog-section"
        containerClass=""
      />
      <>
        <section id="blog-section" className="blog1section py-10 bg-white">
          <div className="max-w-screen-xl mx-auto px-4">
            <div className="flex flex-wrap -mx-4">
              <div className="w-full lg:w-2/3 px-4">
                <p className="text-[19px] text-black mb-5">
                  Modern digital products are not built by small, isolated teams
                  working on a few static pages anymore. Today's platforms are
                  constantly evolving throughout mobile apps, web platforms,
                  dashboards, SaaS products, and large-scale enterprise
                  ecosystems. One of the biggest challenges in modern ui/ux
                  design today is maintaining visual consistency across all of
                  these environments.
                </p>
                <p className="text-[19px] text-black mb-5">
                  That’s why we need design systems.
                </p>
                <p className="text-[19px] text-black mb-5">
                  A design system is more than a library of reusable components.
                  It’s a system that defines how digital products should be
                  designed, behave and scale over time. Design systems provide
                  consistency across products and teams, from buttons and
                  layouts to accessibility rules and interaction patterns.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>
                    Without a proper system, products slowly get visually
                    fragmented:
                  </b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Different button styles on different pages
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Typography becomes mixed
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Teams have varying spacing rules
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      User experience feels disjointed
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  <b>A firm opinion:</b>
                </p>

                <p className="text-[19px] text-black mb-5">
                  Many companies think they have a branding problem when what
                  they really have is a system consistency problem.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Visual consistency directly affects user trust, usability, and
                  product scalability, which is why modern
                  <a
                    style={{ color: "#ff7200", fontWeight: "bold" }}
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.crescenticdigital.com/services/ui-ux-design"
                  >
                    {" "}
                    graphic designing
                  </a>{" "}
                  workflows are increasingly based on scalable design systems.
                </p>

                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Why Design Systems Are Essential for Scalable Digital Products
                </h2>
                <p className="text-[19px] text-black mb-5">
                  Design systems enable organizations to scale products without
                  compromising visual quality or consistency of usability.
                </p>
                <p className="text-[19px] text-black mb-5">
                  When teams get larger, it’s not possible to manually enforce
                  design standards. Design systems tackle this challenge by
                  creating reusable guidelines and shared UI components that
                  everybody uses.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Key benefits include:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Accelerated product development
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Better cooperation
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      less duplication of design
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Consistent user experiences
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Simpler team onboarding
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  Teams leverage common UI elements by reusing standard
                  components rather than redesigning them over and over.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Here’s a brief comparison:</b>
                </p>

                <Image
                  src="/imgs/blogs/blog141-2.png"
                  width={850}
                  height={400}
                  className="object-fit-cover main-cs-img2 rounded"
                  alt="Hero Image"
                />

                <p className="text-[19px] text-black mb-5">
                  A great example is Airbnb’s Design Language System (DLS) that
                  helped bring more uniformity to product experiences across
                  platforms and increased collaboration between design and
                  engineering teams.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Google’s Material Design system did much the same,
                  standardizing the interface for thousands of products and
                  devices.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Strong opinion:</b>
                </p>
                <p className="text-[19px] text-black mb-5">
                  When a company wants to expand digitally, inconsistency is
                  inevitable without a design system.
                </p>
                <Image
                  src="/imgs/blogs/blog141-3.png"
                  width={850}
                  height={400}
                  className="object-fit-cover main-cs-img2 rounded"
                  alt="Hero Image"
                />

                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Core Components of a Design System: Colors, Typography, and
                  Spacing
                </h2>
                <p className="text-[19px] text-black mb-5">
                  All great design systems are built on foundational visual
                  rules. The most important are:
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Color systems Typography Spacing scales
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Component Libraries Grid Layouts
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  They make interfaces more predictable and familiar.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Typography plays a crucial role in readability and
                  accessibility. Poorly designed typography creates visual noise
                  and decreases usability.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Modern systems specify:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Font size
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Lines’ heights
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Type Weights
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Headings levels
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Responsive text size
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  Spacing systems are just as important. Regular spacing
                  enhances visual balance and user understanding.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Popular spacing systems include:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      4px grid 8px grid
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Modular spacing scales
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  This maintains visual consistency between product layouts.
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Branding consistency
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Accessibility compliance 0%
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Dark mode support
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      According to Semantic UI
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  <b>For example:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      The hues of victory
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Warning coloration
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Error signals
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  For example, IBM uses a structured design system called the
                  Carbon Design System to unify their complicated enterprise
                  platforms.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Strong opinion:</b>
                </p>
                <p className="text-[19px] text-black mb-5">
                  Even with great functionality, inconsistent spacing and
                  typography gives products an unfinished feel.
                </p>

                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Design Tokens and Maintaining Visual Consistency Across
                  Platforms
                </h2>
                <p className="text-[19px] text-black mb-5">
                  Design Tokens is one of the most important modern concepts for
                  scalable ui/ux systems.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Design tokens are single points of truth that hold visual
                  values such as:
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Colors
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Font sizes
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Border radii
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Spacing values
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Shadows{" "}
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  Instead of hardcoding the same values again and again, teams
                  use tokens across platforms.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>For instance:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Token of primary color
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    Spacing token
                    <p className="text-[19px] text-base font-normal text-black">
                      Font scale token
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  <b>This ensures consistency between:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Web applications
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Mobile apps
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Tools for design
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Front-end frameworks
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  If a token changes , you get system-wide updates automatically
                  applied .
                </p>
                <p className="text-[19px] text-black mb-5">
                  This is especially useful for products that are large and
                  multi-platform.
                </p>
                <p className="text-[19px] text-black mb-5">
                  This is a great example using the Salesforce Lightning Design
                  System where tokens are used to ensure consistent interfaces
                  across large enterprise ecosystems.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Design tokens also help with:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Localization themes
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Dark mode adjustment
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Accessibility at scale
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  One of the fastest ways to achieve design inconsistency at
                  scale is hardcoded UI values across large products.
                </p>

                <Image
                  src="/imgs/blogs/blog141-4.png"
                  width={850}
                  height={400}
                  className="object-fit-cover main-cs-img2 rounded"
                  alt="Hero Image"
                />
                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Collaboration Between Designers and Developers Using Design
                  Systems
                </h2>

                <p className="text-[19px] text-black mb-5">
                  One of the biggest advantages of Design Systems is better
                  collaboration between designers and developers.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>
                    Traditionally, design handoff was a major point of friction:
                  </b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Inconsistent implementation
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Space is out of whack
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Different layouts interpretations
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Revisions repeated
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Design systems help reduce this friction through common
                  standards and reusable assets.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Modern workflows typically involve:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Figma’s component libraries
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Storybook docs
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Shared token systems
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Component driven development
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  <b>This is consistent:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Design teams
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Frontend developers
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Product managers
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      QA teams
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5 mt-4">
                  A case study from Shopify’s Polaris system showed that
                  centralized design documentation significantly improved
                  development consistency and reduced interface duplication.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Shared systems also ease onboarding. New developers and
                  designers will be faster because patterns are already there.
                </p>

                <p className="text-[19px] text-black mb-5 mt-4">
                  <b>Strong opinion:</b>
                </p>

                <p className="text-[19px] text-black mb-5 mt-4">
                  Most inconsistencies in products aren’t about lack of talent,
                  but, rather, lack of communication.
                </p>

                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Scaling SaaS and Enterprise Applications with Design Libraries
                </h2>

                <p className="text-[19px] text-black mb-5 mt-4">
                  As SaaS platforms scale, delivering consistent experiences
                  across large enterprise applications gets harder.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  This is why reusable design libraries are critical.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  <b>Modern SaaS systems generally consist of:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Dashboards
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Admin dashboards
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Tools for Analytics
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      User portals
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Multi-role interfaces
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5 mt-4">
                  Without structured libraries, scaling is chaotic.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  <b>Reusable component systems standardize:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Forms
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Tables
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Navigation patterns
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Modals
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Notifications
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5 mt-4">
                  This enhances speed and maintainability.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Microsoft Fluent Design is a great example of this, supporting
                  consistency across large enterprise software ecosystems, while
                  adapting to multiple platforms.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Design systems also save money on development by preventing
                  teams from re-inventing the wheel again and again.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Another big plus is meeting accessibility requirements. With
                  centralized components, it is easier to maintain:
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Keyboard navigation
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Color contrast standards
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Screen Reader Support Enabled
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Strong opinion:
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  As time goes on, enterprise products without centralized
                  design systems become difficult to maintain, expensive to
                  redesign, and annoying to users.
                </p>
                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Conclusion
                </h2>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Modern ui/ux design is more than just aesthetics. It’s about
                  creating scalable systems that are consistent as products grow
                  across platforms, teams and user experiences.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Gone are the days when digital products did not depend on
                  structured design foundations, from Typography and Design
                  Tokens to collaboration workflows and scalable Design Systems.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Common Design System Problems:
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Visual standards are inconsistent
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Bad developer-design alignment
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Duplicated Components
                    </p>
                  </li>

                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Scalability, weak
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Accessibility issues
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5 mt-4">
                  <b> Best Practices:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Build libraries of reusable components
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Standardize fonts and spacing
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Use centralized design token
                    </p>
                  </li>

                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Maintain documentation clearly
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Coordinate design and development workflow
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5 mt-4">
                  <b> Strong opinion</b>
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Strongest digital products are the most consistent, not the
                  most visually complex.
                </p>
                <Image
                  src="/imgs/blogs/blog141-5.png"
                  width={850}
                  height={400}
                  className="object-fit-cover main-cs-img2 rounded"
                  alt="Hero Image"
                />

                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Ready to Build Scalable UI/UX Systems?
                </h2>
                <p className="text-[19px] text-black mb-5 mt-4">
                  At Crescentic Digital we help businesses build scalable design
                  systems, modern interfaces and consistent digital experiences
                  that are built for long term growth.
                </p>
                <p className="text-[19px] text-black mb-5 mt-4">
                  Looking for a visually consistent product that scales
                  seamlessly across platforms and teams?Check out our
                  <a
                    style={{ color: "#ff7200", fontWeight: "bold" }}
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.crescenticdigital.com/contact#contact-section"
                  >
                    {" "}
                    Contact Page
                  </a>{" "}
                  and let’s build a design system around your product ecosystem.
                </p>
              </div>
              <div className="w-full lg:w-1/3 px-4">
                <BlogInnerRightSide />
              </div>
            </div>
          </div>
        </section>
      </>
    </>
  );
}
