"use client";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { trackLead } from "@/app/utils/analytics";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import ReCAPTCHA from "react-google-recaptcha";
import { yupResolver } from "@hookform/resolvers/yup";
import { validationSchema } from "../../utils/validation-schema";

const Form = () => {
  const {
    register, handleSubmit, formState: { errors }, reset, setValue, trigger,
  } = useForm({
    resolver: yupResolver(validationSchema(true)),
  });

  const [status, setStatus] = React.useState("");
  const [recaptchaValue, setRecaptchaValue] = React.useState(null);
  const router = useRouter();
  const submittingRef = useRef(false);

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
        trackLead("contact_page_form");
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


  return (
    <section
      className="body-font bg-white bg-no-repeat bg-cover bg-center relative mb-16 "
      style={{ backgroundImage: "url('/imgs/contact/bg-img.webp')" }}
    >
      <div
        className="container mx-auto max-w-5xl rounded"
        data-aos="fade-up"
        data-aos-duration="4000"
      >
        <div id="contact-section" className="bg-orange-600 px-4 sm:px-8 md:px-12 lg:px-20 py-10 sm:py-14 md:py-20 relative -top-5 rounded-lg shadow-lg">
          <h4 className="w-full text-xl text-center mb-4 text-white font-semibold">
            Contact Us
          </h4>
          <h2 className="max-w-3xl mx-auto text-3xl text-center mb-10 md:text-5xl font-bold text-white">
            We’re Here to Help – Reach Out!
          </h2>
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* First row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <input
                  {...register("name")}
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                />
                {errors.name && (
                  <p className="text-sm text-red-300">{errors.name.message}</p>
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
                  <p className="text-sm text-red-300">{errors.email.message}</p>
                )}
              </div>
            </div>

            {/* Second row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <input
                  {...register("phone")}
                  type="number"
                  placeholder="Phone"
                  className="w-full px-4 appearance-none py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
                />
                {errors.phone && (
                  <p className="text-sm text-red-300">{errors.phone.message}</p>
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
                  <p className="text-sm text-red-300">{errors.subject.message}</p>
                )}
              </div>
            </div>

            {/* Message area */}
            <div className="flex flex-col gap-1">
              <textarea
                {...register("message")}
                rows="5"
                placeholder="Your Message"
                className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"></textarea>
              {errors.message && (
                <p className="text-sm text-red-300">{errors.message.message}</p>
              )}
            </div>
            {/* Recaptcha */}
            <div className="mb-3">
              {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
                <ReCAPTCHA
                  sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                  onChange={setRecaptchaValue}
                />
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-center w-full mt-2">
              <div className="w-full max-w-sm">
                <button
                  type="submit"
                  className="w-full bg-transparent border text-white hover:bg-gray-100 hover:text-orange-600 font-semibold py-3 rounded transition duration-300"
                >
                  Send Message
                </button>
              </div>
            </div>
            {status && (
              <div className="text-sm text-center mt-4 bg-white/20 text-white p-3 rounded">
                {status}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Form;
