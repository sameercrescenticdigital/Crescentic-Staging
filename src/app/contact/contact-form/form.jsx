"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";

const Form = () => {
  const { register, handleSubmit, reset } = useForm();
  const [status, setStatus] = React.useState("");
  const [recaptchaValue, setRecaptchaValue] = React.useState(null);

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
    <section
      className="body-font bg-white bg-no-repeat bg-cover bg-center h-[620px] relative mb-16 "
      style={{ backgroundImage: "url('/imgs/contact/bg-img.png')" }}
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
          <form className="space-y-6">
            {/* First row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            {/* Second row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            {/* Message area */}
            <textarea
              {...register("message", { required: true })}
              rows="5"
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-md bg-white text-black placeholder-gray-500 focus-visible:outline-none"
            ></textarea>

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
          </form>
        </div>
      </div>
    </section>
  );
};

export default Form;
