"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

const UpworkIcon = () => (
  <svg viewBox="0 0 32 32" className="w-8 h-8" fill="white">
    <circle cx="16" cy="16" r="14" fill="#14A800" />
    <path d="M22.5 11.5a3.5 3.5 0 0 0-3.5 3.5v1.5h-1V11h-1.5v5.5a2 2 0 0 1-4 0V11H11v5.5a3.5 3.5 0 0 0 7 0v-1.5a2 2 0 0 1 4 0v5H23.5v-5a3.5 3.5 0 0 0-1-2.5Z" />
  </svg>
);

const ClutchIcon = () => (
  <svg viewBox="0 0 32 32" className="w-8 h-8" fill="white">
    <circle cx="16" cy="16" r="14" fill="#FF5A00" />
    <path d="M20.5 11h-9v10h9v-3.5h-5.5v-3h5.5V11Z" />
  </svg>
);

const addresses = [
  {
    icon: <MapPin size={20} className="text-primary mt-1" />,
    linesEn: ["160 Robinson Road #14-04", "Singapore (068914)78754"],
  },
  {
    icon: <MapPin size={20} className="text-primary mt-1" />,
    linesEn: ["5011 Headway Cir Ste 9595", "Austin, TX 78754"],
  },
  {
    icon: <Phone size={20} className="text-primary mt-1" />,
    linesEn: [
      <Link
        target="_black"
        href="tel:+33633913816"
        className="underline"
        key="phone"
      >
        +33633913816
      </Link>,
    ],
  },
  {
    icon: <Mail size={20} className="text-primary mt-1" />,
    linesEn: [
      <Link
        target="_black"
        href="mailto:sales@crescenticdigital.com"
        className="underline"
        key="mail"
      >
        sales@crescenticdigital.com
      </Link>,
    ],
  },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/crescenticdigital1",
    img: "/imgs/contact4.png",
    alt: "Facebook",
  },
  {
    href: "https://www.instagram.com/crescenticdigital",
    img: "/imgs/contact5.png",
    alt: "Instagram",
  },
  {
    href: "https://www.linkedin.com/company/crescentic-digital",
    img: "/imgs/contact1.png",
    alt: "LinkedIn",
  },
  {
    href: "https://www.upwork.com/freelancers/saliksaeedahmed",
    img: "/imgs/contact8.png",
    alt: "Upwork",
  },
  {
    href: "https://clutch.co/profile/crescentic-digital#review-367696",
    img: "/imgs/contact9.png",
    alt: "Clutch",
  },
];

const overviewLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact#contact-section", label: "Contact Us" },
];

const webLinks = [
  {
    href: "/services/custom-website-development",
    label: "Custom Web Development",
  },
  { href: "/services/ui-ux-design", label: "UI/UX Design Services" },
  { href: "/services/shopify-development", label: "Shopify Development" },
  { href: "/services/magento-development", label: "Magento Development" },
  { href: "/services/wordpress-development", label: "Wordpress Development" },
  { href: "/services/web-portal-development", label: "Custom Portal" },
];

const digitalLinks = [
  {
    href: "/services/social-media-management",
    label: "Social Media Marketing & Management",
  },
  {
    href: "/services/email-marketing-services",
    label: "Email Marketing Services",
  },
  {
    href: "/services/search-engine-optimization",
    label: "Search Engine Optimization (SEO) Services",
  },
  {
    href: "/services/conversion-rate-optimization",
    label: "(CRO) Conversion Rate Optimization",
  },
];

export default function Footer() {
  return (
    <footer className=" bg-black text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="footer-lay grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {/* Logo & Address */}
          <div className="flex flex-col items-start">
            <Link href="/" className="inline-block mb-4">
              <Image
                width={240}
                height={60}
                src="/imgs/crescentic-logo.png"
                className="mb-4 w-40 h-auto"
                style={{ height: "auto" }}
                alt="Crescentic Digital"
              />
            </Link>

            <address className="not-italic mb-4 space-y-2">
              {addresses.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 justify-start">
                  <span className="">{item.icon}</span>
                  <span>
                    {item.linesEn.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </address>

            <div className="flex gap-4 mt-2 items-center">
              {socialLinks.map((s, i) => (
                <Link
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:bg-orange-600 rounded-full transition"
                >
                  {s.icon ? (
                    s.icon
                  ) : (
                    <Image width={32} height={32} src={s.img} alt={s.alt} />
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-3xl font-bold mb-6">Overview</h3>
            <ul>
              {overviewLinks.map((link) => (
                <li
                  key={link.href}
                  className="mb-2 text-lg custom-animate-link"
                >
                  <Link
                    href={link.href}
                    className="hover:text-orange-600 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Web Solutions */}
          <div>
            <h3 className="text-3xl font-bold mb-6">Web Solutions</h3>
            <ul>
              {webLinks.map((link) => (
                <li
                  key={link.href}
                  className="mb-2 text-lg custom-animate-link"
                >
                  <Link
                    href={link.href}
                    className="hover:text-orange-600 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Marketing */}
          <div>
            <h3 className="text-3xl font-bold mb-6">Digital Marketing</h3>
            <ul>
              {digitalLinks.map((link) => (
                <li
                  key={link.href}
                  className="mb-2 text-lg custom-animate-link"
                >
                  <Link
                    href={link.href}
                    className="hover:text-orange-600 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-400 pt-2 pb-2 gap-2 text-sm bg-black/50">
          <div className="flex gap-4 items-center">
            <Link
              href="/privacy-policy"
              className="hover:text-orange-600 transition"
            >
              Privacy Policy
            </Link>
            <span>|</span>
            <Link
              href="/terms-and-conditions"
              className="hover:text-orange-600 transition"
            >
              Terms & Conditions
            </Link>
                 <span>|</span>
            <Link
              href="/anti-spam-policy"
              className="hover:text-orange-600 transition"
            >
              Anti Spam Policy
            </Link>
          </div>
          <div className="text-center md:text-right">
            © 2026 Crescentic Digital.
          </div>
        </div>
      </div>
    </footer>
  );
}
