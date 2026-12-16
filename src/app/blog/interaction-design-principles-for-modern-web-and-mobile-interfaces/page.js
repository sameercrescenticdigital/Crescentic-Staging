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
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/blog/interaction-design-principles-for-modern-web-and-mobile-interfaces" },
  title: "Interaction Design Principles for Better User Experiences",
  description:
    "Apply Interaction Design Principles to create intuitive web and mobile interfaces with better usability, engagement, and accessibility.",
  alternates: {
    canonical:
      "https://www.crescenticdigital.com/blog/interaction-design-principles-for-modern-web-and-mobile-interfaces",
  },
  keywords:
    "Interaction Design Principles, Core Principles, User Feedback,Microinteractions, Interface Design, Interaction Design",
};

export default function BlogInner() {
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/blogs/interaction-design-principles-for-modern-web-and-mobile-interfaces.png" />
      <BlogDetailBanner
        title="Interaction Design Principles for Modern Web and Mobile Interfaces
"
        description=""
        imagePath="/imgs/blogs/interaction-design-principles-for-modern-web-and-mobile-interfaces.png"
        link="#blog-section"
        containerClass=""
      />
      <>
        <section id="blog-section" className="blog1section py-10 bg-white">
          <div className="max-w-screen-xl mx-auto px-4">
            <div className="flex flex-wrap -mx-4">
              <div className="w-full lg:w-2/3 px-4">
                <p className="text-[19px] text-black mb-5">
                  Users who can easily complete their tasks without feeling
                  frustrated, quickly and confidently are more likely to be
                  satisfied with digital products. Every click, swipe or tap can
                  make a difference to the user's experience, whether they are
                  shopping, using SaaS, managing their finances, booking
                  services, etc.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Interaction Design Principles is essential. The interaction
                  design process focuses on the way users interact with digital
                  products, and how they respond. The focus is not just on
                  visual appeal, but also includes usability, engagement,
                  behavior and responsiveness.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Websites and applications for mobile devices are supposed to
                  be intuitive. Before using any product, users rarely read the
                  instructions. They rely instead on patterns they are familiar
                  with and the immediate responses of their system to guide
                  them.
                </p>
                <p className="text-[19px] text-black mb-5">
                  It is my opinion that the best interfaces do not need users to
                  even think about them.
                </p>
                <p className="text-[19px] text-black mb-5">
                  A good interaction design will reduce confusion and improve
                  task completion rates. It also creates an experience that
                  feels natural right from the start.
                </p>
                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  The Core Principles for Interaction Design of Modern
                  Interfaces
                </h2>
                <p className="text-[19px] text-black mb-5">
                  Every digital product that is successful follows a few Core
                  Principles to make interaction easier and predictable.
                </p>
                <p className="text-[19px] text-black mb-5">
                  The designers can use these principles to create technology
                  that is more in line with human behaviour, rather than trying
                  to force users to adapt to new technologies.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>The following are some of the key principles:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Clarity{" "}
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Consistency
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      You can also Contact Us for More Information.
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Accessibility
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Efficiency{" "}
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Learning Ability
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  <b>Always make sure that you understand the following:</b>


                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      What are the available actions?
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Next up:
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      If an action is successful
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      What to do when you make a mistake?
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  When a user presses a certain button, he or she should see a
                  visual confirmation. Uncertainty increases without
                  confirmation.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>This is a quick overview:</b>
                </p>
                <Image
                  src="/imgs/blogs/blog147-2.png"
                  width={850}
                  height={400}
                  className="object-fit-cover main-cs-img2 rounded"
                  alt="Hero Image"
                />

                <p className="text-[19px] text-black mb-5">
                  Apple has built its reputation by maintaining strong standards
                  of interaction that are familiar on all devices and across
                  applications.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Users should not have to guess at how an interface functions.
                  The design is already causing friction if they have to guess.
                </p>
                <Image
                  src="/imgs/blogs/blog147-3.png"
                  width={850}
                  height={400}
                  className="object-fit-cover main-cs-img2 rounded"
                  alt="Hero Image"
                />
                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Keep Users Engaged and Informed with User Feedback Systems
                </h2>

                <p className="text-[19px] text-black mb-5">
                  User feedback is one of the overlooked features of digital
                  products.
                </p>
                <p className="text-[19px] text-black mb-5">
                  The feedback is a dialogue between the users and their
                  systems. Each action must be followed by a confirmation of
                  what occurred.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Examples include:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Loading indicators
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Success messages
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Notifications of Error
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      The progress bars{" "}
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Hover over the states
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Validation messages for forms
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  Users often make assumptions about problems without feedback.
                </p>

                <p className="text-[19px] text-black mb-5">
                  Online payments is a common example. Payment information must
                  be clearly displayed when users enter payment details.
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Process Status
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Success
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Error handling steps
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  Nielsen Norman Group research consistently shows how clear
                  feedback from systems improves customer satisfaction and
                  decreases abandonment.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Google Forms has a case study that is practical. The real-time
                  verification alerts the user immediately if information is
                  incorrect or missing. This reduces submission errors by a
                  significant amount.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>
A good feedback system should:
                  </b>

                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Immediate
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Relevance
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Simple to Understand
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Non-disruptive
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">

                  <b>
  Strong opinion:
                  </b><br/>

                   The silence is among the worst experiences for
                  users. Each important act deserves an appropriate response.
                </p>
                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  The impact of microinteractions on user experience
                </h2>
                <p className="text-[19px] text-black mb-5">
                  microinteractions are often responsible for the polished feel
                  of modern digital experiences.
                </p>
                <p className="text-[19px] text-black mb-5">
                  The microinteractions that are triggered by user action can be
                  small.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>
  Examples include:
                  </b>

                  </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Animations of the Like Button
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Confirmation by swipe
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Alert badges
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Pull-to-refresh indicators
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Measures of password strength
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  These interactions, although small in size, play an important
                  role in the usability of the app and its engagement.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>It helps users to:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Understanding system status
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      You will receive confirmation
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Confidence is key
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Smoother interaction
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  Facebook's response system is an example that everyone knows.
                  Simple animations confirm the interaction instantly and make
                  it more fun.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Four components are often present in well-designed
                  microinteractions:
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Trigger
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Rules
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      You can also Contact Us for More Information.
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Loops and modes
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  The elements of communication are important for a meaningful
                  relationship between the users and their systems.
                </p>
                <p className="text-[19px] text-black mb-5">

                  <b>Strong opinion:</b><br/>

                   microinteractions aren't decorative details.
                  These are tools to help the user understand what's happening.
                </p>
                <p className="text-[19px] text-black mb-5">
                  They make the product feel alive and responsive when used
                  properly.
                </p>

                <Image
                  src="/imgs/blogs/blog147-4.png"
                  width={850}
                  height={400}
                  className="object-fit-cover main-cs-img2 rounded"
                  alt="Hero Image"
                />
                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  The interface design should be consistent, predictable, and
                  usable.
                </h2>

                <p className="text-[19px] text-black mb-5">
                  Consistency is key to a successful interface design.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Repetition helps users learn patterns of interaction.
                  Confusion increases when similar actions are performed
                  differently on different screens.
                </p>

                <p className="text-[19px] text-black mb-5">
                  <b>Consistency is:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Buttons
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Menus{" "}
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      The Icons
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Formal behaviors
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Error handling
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Layout Structures
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  Users can easily transfer their previous product knowledge to
                  other sections.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Airbnb is a good example. The interaction patterns are
                  consistent across the entire platform, whether users manage
                  bookings, browse listings or update their profiles.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>The consistency of the metrics can also be improved by:</b>

                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Rates of task completion
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      User satisfaction
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Error reduction
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Retention
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  Predictability of interaction is another important factor.
                </p>

                <p className="text-[19px] text-black mb-5">
                  Before taking any action, users should have the ability to
                  predict what will happen. Unexpected outcomes can be
                  frustrating and cause a loss of trust.
                </p>
                <p className="text-[19px] text-black mb-5">
                  It is important to note that consistency does not mean every
                  screen must look the same. Every interaction should feel
                  comfortable.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Users can focus more on their goals by using predictable
                  systems.
                </p>
                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Accessibility considerations in interaction design
                </h2>
                <p className="text-[19px] text-black mb-5">
                  Modern interaction design should be able to work with people
                  of different abilities, devices and preferences.
                </p>
                <p className="text-[19px] text-black mb-5">
                  It is more than just a requirement for compliance. This is an
                  usability requirement.
                </p>
                <p className="text-[19px] text-black mb-5">
                  <b>Accessible interaction systems support:</b>
                </p>

                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Keyboard Navigation
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Screen Readers
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Voice controls
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Touch interaction
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Accessible technologies
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  <b>Accessibility practices that are important include:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Focus indicators
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Big touch targets
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Labels with Meaning
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Proper contrast ratios
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Reduction in motion options
                    </p>
                  </li>
                </ul>

                <p className="text-[19px] text-black mb-5">
                  The World Health Organization estimates that more than a
                  billion people live in the world with varying degrees of
                  disability. Designing experiences that are accessible
                  increases usability and benefits a large portion of the global
                  population.
                </p>

                <p className="text-[19px] text-black mb-5">
                  Microsoft's Inclusive Design Framework demonstrates that
                  accessibility improvements are often beneficial to all users
                  and not only those with disabilities.
                </p>
                <p className="text-[19px] text-black mb-5">
                   <b>As an example:</b>


                  </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Mobile users will benefit from larger buttons
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Everyone benefits from clear labels
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Improved contrast makes it easier to read in brighter
                      environments
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  Accessibility should not be considered an option. This is a
                  part of professional digital product creation.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Most successful products work for the largest possible
                  audience.
                </p>

                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Last Thoughts
                </h2>

                <p className="text-[19px] text-black mb-5">
                  Strong Principles of Interaction Design influence how digital
                  products are used by users.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Every interaction, whether it's a thoughtful microinteraction
                  or a consistent interface design, impacts user satisfaction
                  and success.
                </p>

                <p className="text-[19px] text-black mb-5 mt-4">
                  <b>Common Interaction Design Challenges:</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Unclear Navigation
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Feedback systems with weak feedback
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Interactions that are inconsistent
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Accessibility support is poor
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Workflows that are too complicated
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5 mt-4">
                  <b>The Best Practices</b>
                </p>
                <ul className="text-black list-disc pl-5 space-y-4">
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Clarity is more important than complexity
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Give immediate feedback
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Microinteractions are important.
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Consistency across all interfaces
                    </p>
                  </li>
                  <li className="text-lg font-bold">
                    <p className="text-[19px] text-base font-normal text-black">
                      Accessible design is important
                    </p>
                  </li>
                </ul>
                <p className="text-[19px] text-black mb-5">
                  <b>Strong opinion: </b>
                  <br />
                  Users seldom remember specific design elements but always the
                  way a product makes them feel. A great interaction design
                  builds confidence, comfort and trust.
                </p>

                <Image
                  src="/imgs/blogs/blog147-5.png"
                  width={850}
                  height={400}
                  className="object-fit-cover main-cs-img2 rounded"
                  alt="Hero Image"
                />
                <h2 className="text-[34px] mt-5 text-black font-bold mb-3">
                  Are you ready to create better digital experiences?
                </h2>

                <p className="text-[19px] text-black mb-5">
                  Crescentic Digital helps businesses create modern mobile and
                  web experiences by using proven
                  <a
                    style={{ color: "#ff7200", fontWeight: "bold" }}
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.crescenticdigital.com/services/ui-ux-design"
                  >
                    {" "}
                    Interaction Designing
                  </a>{" "}
                  techniques that increase usability, customer engagement and
                  satisfaction.
                </p>
                <p className="text-[19px] text-black mb-5">
                  Want to develop intuitive digital products users will enjoy?
                </p>
                <p className="text-[19px] text-black mb-5">
                  Visit our
                  <a
                    style={{ color: "#ff7200", fontWeight: "bold" }}
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.crescenticdigital.com/contact#contact-section"
                  >
                    {" "}
                    Contact page
                  </a>{" "}
                  and we'll build an experience that combines usability,
                  accessibility, and performance in order to deliver
                  quantifiable business results.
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
