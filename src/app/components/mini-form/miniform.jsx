"use client";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { trackLead } from "@/app/utils/analytics";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ReCAPTCHA from "react-google-recaptcha";
import { yupResolver } from "@hookform/resolvers/yup";
import { validationSchema } from "./utils/validation-schema";

const MiniForm = () => {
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
        trackLead("blog_consultation_form");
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
    <div className="bg-[#f4f4f4] rounded-lg p-5" data-aos="fade-left">
      <h2 className="text-black font-bold text-lg mb-3">Start Your Expert Consultation</h2>
      <p className="text-black-50 mb-4">
        Please write your name and contact information below. We will respond as
        soon as possible.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          {...register("name")}
          className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        {errors.name && (
          <p className="text-sm text-red-300">{errors.name.message}</p>
        )}
        <input
          type="email"
          placeholder="Email"
          {...register("email")}
          className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        {errors.email && (
          <p className="text-sm text-red-300">{errors.email.message}</p>
        )}
        <input
          type="text"
          placeholder="Subject"
          {...register("subject")}
          className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        {errors.subject && (
          <p className="text-sm text-red-300">{errors.subject.message}</p>
        )}
        <textarea
          rows="5"
          placeholder="Your Message"
          {...register("message")}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        {errors.message && (
          <p className="text-sm text-red-300">{errors.message.message}</p>
        )}

        <div className="mt-3 space-y-3">
          <div>
            {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
              <ReCAPTCHA
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                onChange={setRecaptchaValue}
              />
            )}
          </div>

          <button
            type="submit"
            className="bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-white hover:text-orange-600 transition"
          >
            Submit
          </button>

          {status && (
            <div className="text-sm mt-4 text-white text-center bg-black/25 p-3 rounded">
              {status}
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default MiniForm;
