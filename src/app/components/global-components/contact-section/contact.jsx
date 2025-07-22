"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import ReCAPTCHA from "react-google-recaptcha";
import Script from "next/script";

const Contactsec = () => {
  const { register, handleSubmit, reset } = useForm();
  const [status, setStatus] = React.useState("");
  const [recaptchaValue, setRecaptchaValue] = React.useState(null);

  // Re-initialize Calendly widget after script is loaded
  useEffect(() => {
    if (typeof window !== "undefined" && window.Calendly) {
      window.Calendly.initInlineWidgets();
    }
  }, []);

  const onSubmit = async (data) => {
    if (!recaptchaValue) {
      setStatus("Please verify that you are not a robot.");
      return;
    }

    data.recaptcha = recaptchaValue;

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    if (result.success) {
      setStatus("We will get back to you within 24 hours.!");
      reset();
      setRecaptchaValue(null);
    } else {
      setStatus("Failed to send.");
    }
  };

  return (
    <section className="bg-orange-600 text-white py-20 overflow-hidden">
      {/* Calendly Script */}
      <Script
        id="calendly-script"
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (window.Calendly) {
            window.Calendly.initInlineWidgets();
          }
        }}
      />

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Left Column */}
          <div className="md:col-span-3" data-aos="fade-right">
            <h5 className="bg-white text-orange-500 inline-block py-1 px-6 text-lg font-medium mb-4 rounded-r-full">
              Make An Appointment
            </h5>
            <h2 className="text-4xl font-bold mb-3">Contact Us</h2>
            <p className="text-lg mb-6">
              Thank you for your interest in Crescentic Digital.
            </p>

            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              {/* Row 1: Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  {...register("name", { required: true })}
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                />
                <input
                  {...register("email", { required: true })}
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                />
              </div>

              {/* Row 2: Phone + Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  {...register("phone", { required: true })}
                  type="text"
                  placeholder="Phone"
                  className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                />
                <input
                  {...register("subject", { required: true })}
                  type="text"
                  placeholder="Subject"
                  className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                />
              </div>

              {/* Message Field */}
              <textarea
                {...register("message", { required: true })}
                rows="5"
                placeholder="Your Message"
                className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
              ></textarea>

              {/* reCAPTCHA */}
              <div className="mb-3">
                {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
                  <ReCAPTCHA
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                    onChange={setRecaptchaValue}
                  />
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-start mt-2">
                <button
                  type="submit"
                  className="bg-transparent border text-white hover:bg-white hover:text-orange-600 font-semibold px-6 py-3 rounded transition duration-300"
                >
                  Send Message
                </button>
              </div>

              {/* Status Message */}
              {status && (
                <div className="text-sm mt-4 bg-white/20 p-3 rounded">
                  <i className="fa fa-info-circle mr-2"></i>
                  {status}
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Calendly Widget */}
          <div className="md:col-span-2" data-aos="fade-left">
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/crescenticdigital-sales"
              style={{ minWidth: "100%", height: "100%" }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactsec;
