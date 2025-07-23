"use client";

import Image from "next/image";
import React from "react";

const LongSection2 = () => {
  return (
    <>
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="w-full text-black">
            {/* Heading */}
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              data-aos="fade-up"
            >
              Challenge
            </h2>

            {/* Paragraph */}
            <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
              Eskills Academy required a powerful, user-friendly website which
              could accommodate the teaching of courses in IT, cybersecurity,
              and data science. The system had to handle thousands of users
              seamlessly, providing easy registrations and managing heavy
              traffic with minimal issues. Moreover, it had to offer lifetime
              access across the globe to all learners.
            </p>

            {/* Image 1 */}
            <Image
              src="/imgs/case-study/cs2-img1.png"
              width={1300}
              data-aos="fade-up"
              height={900}
              alt="Hero Image"
              className="w-full object-cover rounded-xl mb-6"
            />

            {/* Paragraph */}
            <p className="text-base md:text-lg mb-10" data-aos="fade-up">
              To respond to these requirements we constructed a site that is
              visually appealing with an orderly layout and uncomplicated design
              while also being fast and responsive. The site also features
              secure logins, easy enrolment, and seamless video streaming. A
              performance check was made to the platform by testing with a large
              number of users. Balance was maintained under strain. Now students
              are able to learn at their most convenient time, from anywhere in
              the world, without any interruptions or hold-ups.
            </p>

            {/* Two Column Row */}
            <div className="flex flex-col md:flex-row md:items-start gap-8">
              {/* Left Column (List) */}
              <div className="md:w-1/2 w-full bg-gray-100 p-6 rounded-xl" data-aos="fade-up">
                <h3 className="text-2xl font-semibold mb-4">
                  Key Issues to be Monitored:
                </h3>
                <ul className="list-disc list-inside space-y-3 text-base md:text-lg">
                  <li>
                    Website functionality at peak traffic times to prevent slow
                    response time or system crashes.
                  </li>
                  <li>
                    Protection of sensitive data such as username, passwords,
                    and payment details.
                  </li>
                  <li>Maintenance free count of registration for all users.</li>
                  <li>
                    Running a video on any device with no glitches, playback
                    overlays and delays and top-tier clarity.
                  </li>
                  <li>No expiry dates on online content access.</li>
                  <li>
                    Ability of the site to function on mobile as well as on
                    various browsers, monitors, and smartphones of different
                    dimensions.
                  </li>
                </ul>
              </div>

              {/* Right Column (Image) */}
              <div className="md:w-1/2 w-full" data-aos="fade-up">
                <Image
                  src="/imgs/case-study/cs2-img2.png"
                  width={640}
                  height={490}
                  alt="Hero Image"
                  className="h object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LongSection2;
