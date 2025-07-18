"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ReCAPTCHA from "react-google-recaptcha";

const MiniForm = () => {
  const [checked, setChecked] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const [status, setStatus] = React.useState("");
  const [recaptchaValue, setRecaptchaValue] = React.useState(null);

  const onSubmit = async (data) => {
    if (!checked) {
      setStatus("Please confirm that you have read already.");
      return;
    }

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
    <div className="bg-gray-200 rounded-lg p-5" data-aos="fade-left">
      <h2 className="text-black font-bold text-lg mb-3">Speak to an Expert</h2>
      <p className="text-black-50 mb-4">
        Please write your name and contact information below. We will respond as
        soon as possible.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          {...register("name", { required: true })}
          className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
          className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <input
          type="text"
          placeholder="Subject"
          {...register("subject", { required: true })}
          className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <textarea
          rows="5"
          placeholder="Your Message"
          {...register("message", { required: true })}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        <div className="mt-3 space-y-3">
          <div className="flex items-center">
            <input
              id="radio-style-toggle"
              type="checkbox"
              checked={checked}
              onChange={() => setChecked(!checked)}
              className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
            />
            <label
              htmlFor="radio-style-toggle"
              className="ml-2 text-sm text-gray-700"
            >
              I confirm that I've read already
            </label>
          </div>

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
            <div className="bg-blue-100 border border-blue-300 text-blue-700 px-4 py-3 rounded relative mt-4">
              <i className="fa-solid fa-info-circle mr-2"></i>
              {status}
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default MiniForm;
