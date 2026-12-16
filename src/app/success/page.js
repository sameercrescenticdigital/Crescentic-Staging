import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import Link from "next/link";
import { CheckCircle2, Mail, Phone } from "lucide-react";

// Shown after a contact form is sent successfully.
// Kept out of Google (noindex) and out of the sitemap: it is not a page
// people should land on from search.
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/success" },
  title: "Thank You | Crescentic Digital",
  description:
    "Thank you for contacting Crescentic Digital. Our team will get back to you within 24 hours.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/success",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const nextSteps = [
  {
    title: "We review your message",
    text: "Our team reads every request and matches it with the right specialist.",
  },
  {
    title: "We get back to you",
    text: "Expect a reply by email or phone within 24 hours on business days.",
  },
  {
    title: "We plan the next step",
    text: "Together we agree on goals, scope and a clear plan to move forward.",
  },
];

export default function SuccessPage() {
  return (
    <>
      <section
        className="relative w-full overflow-hidden py-44 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/imgs/contact/contact-bg.webp')" }}
      >
        <div className="absolute inset-0 bg-black/90 z-10"></div>

        <div
          className="relative z-20 max-w-4xl mx-auto px-4 flex flex-col items-center text-center text-white"
          data-aos="fade-up"
        >
          <CheckCircle2
            className="w-20 h-20 text-orange-600 mb-6"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h5 className="text-xl md:text-2xl mb-4">Message sent</h5>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Thank You for Reaching Out!
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            We have received your message. Our team will get back to you
            within 24 hours.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href="/"
              className="inline-block bg-white border px-9 rounded-[4px] text-black py-3 shadow hover:bg-orange-500 hover:border-orange-500 hover:text-white transition duration-300 text-[16px]"
            >
              Back to Home
            </Link>
            <Link
              href="/services"
              className="inline-block bg-transparent border px-9 rounded-[4px] text-white py-3 shadow hover:bg-orange-500 hover:border-orange-500 hover:text-white transition duration-300 text-[16px]"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-3xl md:text-5xl font-bold text-black text-center mb-12"
            data-aos="fade-up"
          >
            What Happens Next?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nextSteps.map((step, idx) => (
              <div
                key={step.title}
                className="bg-gray-200 rounded-lg p-8"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <span className="flex items-center justify-center w-12 h-12 rounded-full bg-orange-600 text-white text-xl font-bold mb-5">
                  {idx + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-black mb-2">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-700">{step.text}</p>
              </div>
            ))}
          </div>

          <div
            className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-12 text-lg text-black"
            data-aos="fade-up"
          >
            <span>Need something sooner?</span>
            <a
              href="mailto:sales@crescenticdigital.com"
              className="flex items-center gap-2 font-semibold hover:text-orange-600 transition"
            >
              <Mail className="w-5 h-5 text-orange-600" aria-hidden="true" />
              sales@crescenticdigital.com
            </a>
            <a
              href="tel:+33633913816"
              className="flex items-center gap-2 font-semibold hover:text-orange-600 transition"
            >
              <Phone className="w-5 h-5 text-orange-600" aria-hidden="true" />
              +33 6 33 91 38 16
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
