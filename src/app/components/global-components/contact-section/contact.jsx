"use client";
import { useRouter } from "next/navigation";
import { trackLead } from "@/app/utils/analytics";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import dynamic from "next/dynamic";
import Script from "next/script";

// reCAPTCHA code is downloaded only when the widget is actually rendered
// (when the contact section comes near the screen), not with the page.
const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), {
  ssr: false,
});
import { usePathname } from "next/navigation";
import { yupResolver } from "@hookform/resolvers/yup";
import { validationSchema } from "../../../utils/validation-schema";

const Contactsec = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    trigger,
  } = useForm({
    resolver: yupResolver(validationSchema(true)),
  });

  const [status, setStatus] = useState("");
  const [recaptchaValue, setRecaptchaValue] = useState(null);
  const router = useRouter();
  const submittingRef = useRef(false);
  const calendlyWidgetRef = useRef(null);
  const sectionRef = useRef(null);
  const pathname = usePathname();

  // Load the Calendly + reCAPTCHA scripts only when the contact section
  // comes near the screen (or someone clicks into the form), so they
  // don't slow down the first load of the page.
  const [loadThirdParty, setLoadThirdParty] = useState(false);

  useEffect(() => {
    if (loadThirdParty) return;
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setLoadThirdParty(true);
      return;
    }

    const NEAR = 800; // px before the section reaches the screen
    let observer;

    // True only when the section is really close to the visible screen.
    // (Guards against the observer firing early while the page is still
    // laying out sliders/images, which made Calendly load at page start.)
    const isNearViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight + NEAR && rect.bottom > -NEAR;
    };

    const startObserving = () => {
      if (isNearViewport()) {
        setLoadThirdParty(true);
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting) && isNearViewport()) {
            setLoadThirdParty(true);
            observer.disconnect();
          }
        },
        { rootMargin: `${NEAR}px 0px` },
      );
      observer.observe(el);
    };

    // Wait until the page has fully loaded, so the layout is final.
    if (document.readyState === "complete") {
      startObserving();
    } else {
      window.addEventListener("load", startObserving, { once: true });
    }

    return () => {
      window.removeEventListener("load", startObserving);
      observer?.disconnect();
    };
  }, [loadThirdParty]);

  const onSubmit = async (data) => {
    // Ignore extra clicks while a submission is already being sent, so one
    // submission can only ever create one lead.
    if (submittingRef.current) return;

    if (!recaptchaValue) {
      setStatus("Please verify that you are not a robot.");
      return;
    }

    data.recaptcha = recaptchaValue;
    submittingRef.current = true;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));

      if (res.ok && result.success) {
        // Count the lead only after the server confirmed the email was sent.
        trackLead("contact_section_form");
        reset();
        setRecaptchaValue(null);
        router.push("/success");
        return;
      }
      setStatus("Failed to send.");
    } catch {
      setStatus("Failed to send.");
    }
    submittingRef.current = false;
  };

  const loadCalendly = () => {
    if (
      typeof window !== "undefined" &&
      window.Calendly &&
      typeof window.Calendly.initInlineWidget === "function"
    ) {
      // Clear previous content before initializing
      if (calendlyWidgetRef.current) {
        calendlyWidgetRef.current.innerHTML = "";
      }

      window.Calendly.initInlineWidget({
        url: "https://calendly.com/crescenticdigital/30min", // your new link
        parentElement: calendlyWidgetRef.current,
        prefill: {},
        utm: {},
      });
    }
  };

  useEffect(() => {
    if (loadThirdParty) loadCalendly();
  }, [pathname, loadThirdParty]); // Re-run when route changes

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      className="bg-orange-600 text-white py-20 overflow-hidden"
    >
      {/* Calendly Script (loaded only once the section is near the screen) */}
      {loadThirdParty && (
        <Script
          id="calendly-widget"
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
          onLoad={loadCalendly}
        />
      )}

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Left Column */}
          <div className="md:col-span-3" data-aos="fade-right">
            <p className="bg-white text-orange-500 inline-block py-1 px-6 text-lg font-medium mb-4 rounded-r-full">
              Make An Appointment
            </p>
            <h2 className="text-4xl font-bold mb-3">Contact Us</h2>
            <p className="text-lg mb-6">
              Thank you for your interest in Crescentic Digital.
            </p>

            <form
              className="space-y-6"
              onSubmit={handleSubmit(onSubmit)}
              onFocusCapture={() => setLoadThirdParty(true)}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="Name"
                    className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                  />
                  {errors.name && (
                    <p className="text-sm text-red-300">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                  />
                  {errors.email && (
                    <p className="text-sm text-red-300">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <input
                    {...register("phone")}
                    type="number"
                    placeholder="Phone"
                    className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-300">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <input
                    {...register("subject")}
                    type="text"
                    placeholder="Subject"
                    className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                  />
                  {errors.subject && (
                    <p className="text-sm text-red-300">
                      {errors.subject.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <textarea
                  {...register("message")}
                  rows="5"
                  placeholder="Your Message"
                  className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                ></textarea>
                {errors.message && (
                  <p className="text-sm text-red-300">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div className="mb-3">
                {loadThirdParty && process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
                  <ReCAPTCHA
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                    onChange={setRecaptchaValue}
                  />
                )}
              </div>

              <div className="flex justify-start mt-2">
                <button
                  type="submit"
                  className="bg-transparent border text-white hover:bg-white hover:text-orange-600 font-semibold px-6 py-3 rounded transition duration-300"
                >
                  Send Message
                </button>
              </div>

              {status && (
                <div className="text-sm mt-4 bg-white/20 p-3 rounded">
                  {status}
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Calendly Embed */}
          <div className="md:col-span-2" data-aos="fade-left">
            <div
              ref={calendlyWidgetRef}
              className="w-full h-full min-h-[500px] lg:min-h-[100%]"
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactsec;
