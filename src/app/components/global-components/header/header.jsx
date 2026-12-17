"use client";
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Header = () => {
  const [openMobileService, setOpenMobileService] = useState(false);
  const [openServiceSub, setOpenServiceSub] = useState(null);
  const [openInnerItem, setOpenInnerItem] = useState(null);
  const [hoveredBox, setHoveredBox] = useState("digital-solutions");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const pathname = usePathname();
  const megaMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let scrollY = 0;

    if (isMenuOpen && window.innerWidth < 1200) {
      // Save current scroll position
      scrollY = window.scrollY;

      // Lock body scroll
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
    } else {
      // Restore scroll position
      const savedY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";

      if (savedY) {
        window.scrollTo(0, -parseInt(savedY));
      }
    }

    return () => {
      // Cleanup when component unmounts
      const savedY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";

      if (savedY) {
        window.scrollTo(0, -parseInt(savedY));
      }
    };
  }, [isMenuOpen]);

  const getImageSrc = (box) => {
    switch (box) {
      case "digital-solutions":
        return "/imgs/header/digital-solutions.jpg";
      case "digital-marketing":
        return "/imgs/header/digital-marketing.png";
      case "AI Solution":
        return "/imgs/header/ai.png";
      case "Staff Augmentation":
        return "/imgs/header/staff.png";
      default:
        return "/imgs/header/digital-solutions.jpg";
    }
  };

  // Check if current hovered box should show an image (hide image only for digital-solutions)
  const shouldShowImage = (box) => {
    return box !== "digital-solutions";
  };

  return (
    <header className="w-full fixed top-0 z-50">
      <nav
        className={`transition-all duration-700 ease-in-out ${scrolled
          ? "bg-black/60 backdrop-blur-[20px] px-4 py-4 mt-2 max-w-6xl"
          : "bg-transparent px-6 py-4 mt-2 max-w-full"
          } mx-auto rounded-[100px] flex items-center justify-between`}
      >
        {/* Logo */}
        <div className="flex-1">
          <Link href="/" className="shrink-0">
            <img
              width={240}
              height={60}
              src="/imgs/crescentic-logo.png"
              alt="Crescentic Digital"
              className={`transition-all duration-700 ${scrolled ? "w-32" : "w-44"
                } h-auto`}
              style={{ height: "auto" }}
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden xl:flex justify-center items-center gap-8 text-white font-medium flex-1 relative">
          <Link
            href="/about"
            className="hover:text-orange-500 font-bold transition text-lg py-3"
          >
            About
          </Link>

          {/* Services with Hover */}
          <div className="relative group">
            {/* Trigger link */}
            <Link
              href="/services"
              onMouseEnter={() => {
                setShowMegaMenu(true);
                setHoveredBox("digital-solutions");
              }}
              onMouseLeave={() => {
                setShowMegaMenu(false);
                setHoveredBox("digital-solutions");
              }}
              className="hover:text-orange-500 font-bold transition text-lg py-3"
            >
              Services
            </Link>

            {/* Invisible buffer to prevent flicker */}
            {/* Always in the HTML (so search engines can follow the service
                links); shown/hidden with CSS exactly as before. */}
            {(
              <div
                className={`absolute md:pt-4 pt-0 left-24 -translate-x-1/2 top-[35px] lg:w-[1300px] bg-white shadow-xl z-50 ${showMegaMenu ? "flex" : "hidden"} p-4 rounded-3xl transition-all duration-300 opacity-0 invisible group-hover:visible group-hover:opacity-100`}
                onMouseEnter={() => setShowMegaMenu(true)}
                onMouseLeave={() => setShowMegaMenu(false)}
                ref={megaMenuRef}
              >
                {/* Menu Boxes */}
                <div className="w-1/4 pr-4 border-r border-gray-300 flex flex-col gap-1">
                  {[
                    { id: "digital-solutions", label: "Digital Solutions" },
                    { id: "digital-marketing", label: "Digital Marketing" },
                    { id: "AI Solution", label: "AI Solution" },
                    // { id: "Staff Augmentation", label: "Staff Augmentation" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onMouseEnter={() => setHoveredBox(item.id)}
                      className={`block px-4 py-3 font-semibold rounded-md transition shadow-lg mb-3 text-center
              ${hoveredBox === item.id
                          ? "text-white bg-gradient-to-r from-[#d65f00] to-[#fe7201]"
                          : "text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-[#d65f00] hover:to-[#fe7201]"
                        }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* Service Content */}
                <div
                  className={`${shouldShowImage(hoveredBox) ? "w-1/2" : "w-3/4"
                    } pl-6 space-y-4`}
                >
                  {/* Digital Solutions */}
                  {(
                    <div
                      hidden={hoveredBox !== "digital-solutions"}
                      className={`${hoveredBox === "digital-solutions" ? "grid" : "hidden"} grid-cols-1 md:grid-cols-3 gap-4`}
                    >
                      <div>
                        <h4 className="text-black text-lg mb-2">
                          Website Development
                        </h4>
                        <ul className="list-disc pl-5 marker:text-orange-600">
                          {[
                            {
                              label: "Shopify Development",
                              path: "/services/shopify-development-services",
                            },
                            {
                              label: "Magento Development",
                              path: "/services/magento-development",
                            },
                            {
                              label: "Wordpress Development",
                              path: "/services/wordpress-development",
                            },
                            {
                              label: "Custom Web Development",
                              path: "/services/custom-website-development",
                            },
                            {
                              label: "Web Portal Development",
                              path: "/services/web-portal-development",
                            },
                            {
                              label: "React Web Development",
                              path: "/services/react-web-development",
                            },
                            {
                              label: "Bigcommerce Development",
                              path: "/services/bigcommerce-development",
                            },
                            {
                              label: "Wix Development",
                              path: "/services/wix-development",
                            },
                            {
                              label: "Squarespace Development",
                              path: "/services/squarespace-development",
                            },
                          ].map(({ label, path }) => (
                            <li key={path} className="custom-animate-link-h">
                              <Link
                                key={path}
                                href={path}
                                className={`block py-1 text-md  ${pathname === path
                                  ? "text-orange-600 font-semibold"
                                  : "text-gray-900 hover:text-orange-600"
                                  }`}
                              >
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-black text-lg mb-2">
                          Application Development
                        </h4>
                        <ul className="list-disc pl-5 marker:text-orange-600">
                          {[
                            {
                              label: "Mobile UI/UX Design",
                              path: "/services/mobile-ui-ux-design-service",
                            },
                            {
                              label: "IOS App Development",
                              path: "/services/ios-app-development",
                            },
                            {
                              label: "Android App Development",
                              path: "/services/android-app-development",
                            },
                            {
                              label: "Cross-Platform (Flutter /React Native) ",
                              path: "/services/flutter-app-development",
                            },
                          ].map(({ label, path }) => (
                            <li key={path} className="custom-animate-link-h">
                              <Link
                                key={path}
                                href={path}
                                className={`block py-1 text-md ${pathname === path
                                  ? "text-orange-600 font-semibold"
                                  : "text-gray-900 hover:text-orange-600"
                                  }`}
                              >
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <h4 className="text-black text-lg mt-3">Design</h4>
                        <ul className="list-disc pl-5 marker:text-orange-600">
                          {[
                            {
                              label: "UI/UX Design",
                              path: "/services/ui-ux-design",
                            },
                            {
                              label: "Figma Prototyping Services",
                              path: "/services/figma-prototyping-service",
                            },
                            {
                              label: "Custom Web Design",
                              path: "/services/custom-web-design-service",
                            },
                            {
                              label: "Custom Ecommerce Design Service",
                              path: "/services/custom-ecommerce-design-service",
                            },
                            {
                              label: "AI Video Production",
                              path: "/services/ai-video-production",
                            },
                          ].map(({ label, path }) => (
                            <li key={path} className="custom-animate-link-h">
                              <Link
                                key={path}
                                href={path}
                                className={`block py-1 text-md ${pathname === path
                                  ? "text-orange-600 font-semibold"
                                  : "text-gray-900 hover:text-orange-600"
                                  }`}
                              >
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-black text-lg mb-2">
                          Ecommerce Development
                        </h4>
                        <ul className="list-disc pl-5 marker:text-orange-600">
                          {[
                            {
                              label: "Ecommerce Web Development",
                              path: "/services/ecommerce-web-development",
                            },
                            {
                              label: "B2B eCommerce Development",
                              path: "/services/b2b-ecommerce-development",
                            },
                            {
                              label: "B2C eCommerce Development",
                              path: "/services/b2c-development",
                            },
                            {
                              label: "Woocommerce Development",
                              path: "/services/woocommerce-development",
                            },
                            {
                              label: "Shopware Development",
                              path: "/services/shopware-development",
                            },
                            {
                              label: "Maintenance & Support",
                              path: "/services/maintenance-and-support",
                            },
                            {
                              label: "AI & ML Solutions",
                              path: "/services/ai-and-ml-solutions",
                            },
                            {
                              label: "Shopify B2B Development",
                              path: "/services/shopify-b2b-development",
                            },
                            {
                              label: "Ecommerce Conversion Optimization",
                              path: "/services/ecommerce-conversion-rate-optimization",
                            },
                            {
                              label: "Ecommerce Integration Services",
                              path: "/services/ecommerce-integration-services",
                            },
                          ].map(({ label, path }) => (
                            <li key={path} className="custom-animate-link-h">
                              <Link
                                key={path}
                                href={path}
                                className={`block py-1 text-md  ${pathname === path
                                  ? "text-orange-600 font-semibold"
                                  : "text-gray-900 hover:text-orange-600"
                                  }`}
                              >
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Digital Marketing */}
                  {(
                    <div
                      hidden={hoveredBox !== "digital-marketing"}
                      className={`${hoveredBox === "digital-marketing" ? "grid" : "hidden"} grid-cols-1 md:grid-cols-2 gap-4`}
                    >
                      <div>
                        <h4 className="text-black text-lg mb-2">
                          Digital Marketing
                        </h4>
                        <ul className="list-disc pl-5 marker:text-orange-600">
                          {[
                            {
                              label: "Search Engine Optimization",
                              path: "/services/search-engine-optimization",
                            },
                            {
                              label: "SEM (Search Engine Marketing)",
                              path: "/services/search-engine-marketing",
                            },
                            {
                              label: "Social Media Management",
                              path: "/services/social-media-management",
                            },
                            {
                              label: "(CRO) Conversion Rate Optimization",
                              path: "/services/conversion-rate-optimization",
                            },
                            {
                              label: "Email Marketing Services",
                              path: "/services/email-marketing-services",
                            },
                            {
                              label: "Answer Engine Optimization",
                              path: "/services/answer-engine-optimization",
                            },
                            {
                              label: "AI SEO Services",
                              path: "/services/ai-seo-services",
                            },
                          ].map(({ label, path }) => (
                            <li key={path} className="custom-animate-link-h">
                              <Link
                                key={path}
                                href={path}
                                className={`block py-1 text-md ${pathname === path
                                  ? "text-orange-600 font-semibold"
                                  : "text-gray-900 hover:text-orange-600"
                                  }`}
                              >
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* AI Solution */}
                  {(
                    <div
                      hidden={hoveredBox !== "AI Solution"}
                      className={`${hoveredBox === "AI Solution" ? "grid" : "hidden"} grid-cols-1 md:grid-cols-2 gap-4`}
                    >
                      <div>
                        <h4 className="text-black text-lg mb-2">AI Solution</h4>
                        <ul className="list-disc pl-5 marker:text-orange-600">
                          {[
                            {
                              label: "Process Automation Services",
                              path: "/services/process-automation-services",
                            },
                            {
                              label: "Natural Language Processing",
                              path: "/services/natural-language-processing",
                            },
                            {
                              label: "Generative AI",
                              path: "/services/generative-ai",
                            },
                            {
                              label: "AI Consulting & Assessment",
                              path: "/services/ai-consulting-and-assessment-service",
                            },
                            {
                              label: "Machine Learning Development",
                              path: "/services/machine-learning-development-service",
                            },
                            {
                              label: "AI Agent Development ",
                              path: "/services/ai-agent-development-service",
                            },
                          ].map(({ label, path }) => (
                            <li key={path} className="custom-animate-link-h">
                              <Link
                                key={path}
                                href={path}
                                className={`block py-1 text-md ${pathname === path
                                  ? "text-orange-600 font-semibold"
                                  : "text-gray-900 hover:text-orange-600"
                                  }`}
                              >
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-black text-lg mb-2">
                          Crescentic AI Agents
                        </h4>
                        <ul className="list-disc pl-5 marker:text-orange-600">
                          {[
                            {
                              label: "Zoost AI Ecommerce Solutions",
                              path: "/services/zoost-ai",
                            },
                          ].map(({ label, path }) => (
                            <li key={path} className="custom-animate-link-h">
                              <Link
                                key={path}
                                href={path}
                                className={`block py-1 text-md ${pathname === path
                                  ? "text-orange-600 font-semibold"
                                  : "text-gray-900 hover:text-orange-600"
                                  }`}
                              >
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Staff Augmentation
                  {hoveredBox === "Staff Augmentation" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-black text-lg mb-2">
                          Staff Augmentation
                        </h4>
                        <ul className="list-disc pl-5 marker:text-orange-600">
                          {[
                            // {
                            //   label: "Generative AI",
                            //   path: "/services/generative-ai",
                            // },
                            // {
                            //   label: "Natural Language Processing",
                            //   path: "/services/natural-language-processing",
                            // },
                            // {
                            //   label: "Speech Recognition",
                            //   path: "/services/speech-recognition",
                            // },
                          ].map(({ label, path }) => (
                            <li key={path} className="custom-animate-link-h">
                              <Link
                                key={path}
                                href={path}
                                className={`block py-1 text-md ${
                                  pathname === path
                                    ? "text-orange-600 font-semibold"
                                    : "text-gray-900 hover:text-orange-600"
                                }`}
                              >
                                {label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )} */}
                </div>

                {/* Image Section - now always at the right */}
                {shouldShowImage(hoveredBox) && (
                  <div className="hidden md:flex w-1/4 pl-4">
                    <Image
                      width={300}
                      height={300}
                      src={getImageSrc(hoveredBox)}
                      alt="Service"
                      className="w-full h-auto rounded object-contain"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          <Link
            href="/case-studies"
            className="hover:text-orange-500 font-bold transition text-lg py-3"
          >
            Case Studies
          </Link>
          <Link
            href="/blog"
            className="hover:text-orange-500 font-bold transition text-lg py-3"
          >
            Blog
          </Link>
        </div>

        {/* Contact & Icons */}
        <div className="hidden xl:flex items-center justify-end gap-4 flex-1">
          <div className="fancy-border">
            <Link
              href="/contact#contact-section"
              className="relative z-10 bg-black text-white font-bold px-8 py-2 text-lg rounded-full flex items-center gap-2 hover:bg-orange-500 hover:text-white transition"
            >
              Contact
            </Link>
          </div>
          <Link
            href="mailto:sales@crescenticdigital.com"
            aria-label="Email sales@crescenticdigital.com"
            className="w-12 h-12 rounded-full flex items-center text-lg justify-center bg-black text-white hover:bg-orange-500 hover:text-white transition"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 2H4a2 2 0 00-2 2v16l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z" />
            </svg>
          </Link>
          <Link
            href="tel:+33633913816"
            aria-label="Call +33 6 33 91 38 16"
            className="w-12 h-12 rounded-full flex items-center text-lg justify-center bg-black text-white hover:bg-orange-500 hover:text-white transition"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.054 15.054 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.11-.21c1.2.48 2.5.74 3.83.74a1 1 0 011 1V20a1 1 0 01-1 1C10.84 21 3 13.16 3 3a1 1 0 011-1h3.5a1 1 0 011 1c0 1.33.26 2.63.74 3.83a1.003 1.003 0 01-.21 1.11l-2.2 2.2z" />
            </svg>
          </Link>
        </div>
        {/* Mobile Menu Toggle Button */}
        <div className="xl:hidden flex items-center gap-2">
          {/* Call Button */}
          <div className="border-1 border-white">
            <Link
              href="tel:+33633913816"
              aria-label="Call +33 6 33 91 38 16"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-black text-white hover:bg-orange-500 transition border-1 border-white"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.054 15.054 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.11-.21c1.2.48 2.5.74 3.83.74a1 1 0 011 1V20a1 1 0 01-1 1C10.84 21 3 13.16 3 3a1 1 0 011-1h3.5a1 1 0 011 1c0 1.33.26 2.63.74 3.83a1.003 1.003 0 01-.21 1.11l-2.2 2.2z" />
              </svg>
            </Link>
          </div>
          {/* Message Button */}
          <div className="border-1 border-white">
            <Link
              href="mailto:sales@crescenticdigital.com"
              aria-label="Email sales@crescenticdigital.com"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-black text-white hover:bg-orange-500 transition border-1 border-white"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4a2 2 0 00-2 2v16l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z" />
              </svg>
            </Link>
          </div>
          {/* Hamburger Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
            className="text-white text-3xl p-2 focus:outline-none"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>
      {/* Mobile Sidebar Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-40 xl:hidden">
          <div className="fixed right-0 top-0 h-full w-[100%] p-6 overflow-y-auto shadow-xl z-50">
            {/* Close button inside sidebar */}
            <button
              className="absolute top-4 right-4 text-white"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>

            {/* Sidebar Nav Links */}
            <nav className="flex flex-col gap-5 text-white text-lg font-semibold">
              <Link href="/" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>

              {/* Services Dropdown */}
              <div>
                <button
                  className="flex justify-between items-center w-full"
                  onClick={() => setOpenMobileService(!openMobileService)}
                >
                  <span>Services</span>
                  <span>{openMobileService ? "−" : "+"}</span>
                </button>

                {openMobileService && (
                  <ul className="mt-4 mb-2 pl-2 space-y-5 text-base font-normal">
                    {/* Digital Solutions */}
                    <div>
                      <button
                        className="flex justify-between items-center w-full"
                        onClick={() =>
                          setOpenServiceSub(
                            openServiceSub === "digital" ? null : "digital",
                          )
                        }
                      >
                        <span className="font-bold">Digital Solutions</span>
                        <span className="text-orange-600 font-bold text-2xl">
                          {openServiceSub === "digital" ? "−" : "+"}
                        </span>
                      </button>
                      {openServiceSub === "digital" && (
                        <ul className="pl-4 mt-2 space-y-1">
                          <li className="custom-animate-link-h">
                            <h6 className="mt-3 font-bold border-b border-orange-600 pb-1">
                              Website Development
                            </h6>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/shopify-development-services"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Shopify Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/magento-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Magento Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/wordpress-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Wordpress Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/custom-website-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Custom Web Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/web-portal-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Web Portal Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/react-web-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              React Web Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/bigcommerce-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Bigcommerce Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/wix-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Wix Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/squarespace-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Squarespace Development
                            </Link>
                          </li>

                          <li>
                            <h6 className="mt-3 font-bold border-b border-orange-600 pb-1">
                              Application Development
                            </h6>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/mobile-ui-ux-design-service"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Mobile UI/UX Design
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/ios-app-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              IOS App Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/android-app-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Android App Development
                            </Link>
                          </li>

                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/flutter-app-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Flutter/ Cross-platform
                            </Link>
                          </li>
                          <li>
                            <h6 className="mt-3 font-bold border-b border-orange-600 pb-1">
                              Design
                            </h6>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/ui-ux-design"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              UI/UX Design
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/figma-prototyping-service"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Figma Prototyping Services
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/custom-web-design-service"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Custom Web Design
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/custom-ecommerce-design-service"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Custom Ecommerce Design Service
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/ai-video-production"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              AI Video Production
                            </Link>
                          </li>
                          <li>
                            <h6 className="mt-3 font-bold border-b border-orange-600 pb-1">
                              Ecommerce Development
                            </h6>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/ecommerce-web-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Ecommerce Web Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/b2b-ecommerce-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              B2B eCommerce Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/b2c-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              B2C eCommerce Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/woocommerce-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Woocommerce Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/shopware-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Shopware Development
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/maintenance-and-support"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Maintenance & Support
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/ai-and-ml-solutions"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              AI & ML Solutions
                            </Link>
                          </li>

                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/shopify-b2b-development"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Shopify B2B Development
                            </Link>
                          </li>

                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/ecommerce-conversion-rate-optimization"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Ecommerce Conversion Optimization
                            </Link>
                          </li>

                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/ecommerce-integration-services"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Ecommerce Integration Services
                            </Link>
                          </li>
                        </ul>
                      )}
                    </div>

                    {/* Digital Marketing */}
                    <div>
                      <button
                        className="flex justify-between items-center w-full"
                        onClick={() =>
                          setOpenServiceSub(
                            openServiceSub === "marketing" ? null : "marketing",
                          )
                        }
                      >
                        <span className="font-bold">Digital Marketing</span>
                        <span className="text-orange-600 font-bold text-2xl">
                          {openServiceSub === "marketing" ? "−" : "+"}
                        </span>
                      </button>
                      {openServiceSub === "marketing" && (
                        <ul className="pl-4 mt-2 space-y-1">
                          <li className="custom-animate-link-h">
                            <h6 className="mt-3 font-bold border-b border-orange-600 pb-1">
                              Search Engine Optimization
                            </h6>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/search-engine-optimization"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              SEO (Search Engine Optimization)
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/search-engine-marketing"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              SEM (Search Engine Marketing)
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/social-media-management"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Social Media Management
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/conversion-rate-optimization"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              (CRO) Conversion Rate Optimization
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/email-marketing"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Email Marketing Services
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/ai-seo-services"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              AI SEO Services
                            </Link>
                          </li>
                        </ul>
                      )}
                    </div>

                    {/* AI Solution */}
                    <div>
                      <button
                        className="flex justify-between items-center w-full"
                        onClick={() =>
                          setOpenServiceSub(
                            openServiceSub === "design" ? null : "design",
                          )
                        }
                      >
                        <span className="font-bold">AI Solution</span>
                        <span className="text-orange-600 font-bold text-2xl">
                          {openServiceSub === "design" ? "−" : "+"}
                        </span>
                      </button>
                      {openServiceSub === "design" && (
                        <ul className="pl-4 mt-2 space-y-1">
                          <li>
                            <h6 className="mt-3 font-bold border-b border-orange-600 pb-1">
                              AI Solution
                            </h6>
                          </li>
                          <li>
                            <Link
                              href="/services/process-automation-services"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Process Automation Services
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services/natural-language-processing"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Natural Language Processing
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services/generative-ai"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Generative AI
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services/ai-consulting-and-assessment-service"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              AI Consulting & Assessment
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services/machine-learning-development-service"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Machine Learning
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services/ai-agent-development-service"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              AI Agent Development
                            </Link>
                          </li>

                          {/* <li>
                      <Link href="/services/logo-brand-identity" onClick={() => setIsMenuOpen(false)}>Logo & Brand Identity</Link>
                    </li>
                    <li>
                      <Link href="/services/web-app-design" onClick={() => setIsMenuOpen(false)}>Web & App Design</Link>
                    </li> */}
                        </ul>
                      )}
                      {/* <button
                        className="flex justify-between items-center w-full"
                        onClick={() =>
                          setOpenServiceSub(
                            openServiceSub === "design" ? null : "design"
                          )
                        }
                      >
                        <span className="font-bold">AI Solution</span>
                        <span className="text-orange-600 font-bold text-2xl">
                          {openServiceSub === "design" ? "−" : "+"}
                        </span>
                      </button> */}
                      {openServiceSub === "design" && (
                        <ul className="pl-4 mt-2 space-y-1">
                          <li>
                            <h6 className="mt-3 font-bold border-b border-orange-600 pb-1">
                              Crescentic AI Agents
                            </h6>
                          </li>
                          <li>
                            <Link
                              href="/services/zoost-ai"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Zoost AI Ecommerce Solutions
                            </Link>
                          </li>
                          {/* <li>
                      <Link href="/services/logo-brand-identity" onClick={() => setIsMenuOpen(false)}>Logo & Brand Identity</Link>
                    </li>
                    <li>
                      <Link href="/services/web-app-design" onClick={() => setIsMenuOpen(false)}>Web & App Design</Link>
                    </li> */}
                        </ul>
                      )}
                    </div>

                    {/* Staff Augmentation */}
                    {/* <div>
                      <button
                        className="flex justify-between items-center w-full"
                        onClick={() =>
                          setOpenServiceSub(
                            openServiceSub === "ai" ? null : "ai"
                          )
                        }
                      >
                        <span className="font-bold">Staff Augmentation</span>
                        <span className="text-orange-600 font-bold text-2xl">
                          {openServiceSub === "ai" ? "−" : "+"}
                        </span>
                      </button>
                      {openServiceSub === "ai" && (
                        <ul className="pl-4 mt-2 space-y-1">
                          <li>
                            <h6 className="mt-3 font-bold border-b border-orange-600 pb-1">
                              AI Solution's
                            </h6>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/generative-ai"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              Generative AI
                            </Link>
                          </li>
                          <li className="custom-animate-link-h">
                            <Link
                              href="/services/natural-language-processing"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              NLP
                            </Link>
                          </li>
                        </ul>
                      )}
                    </div> */}
                  </ul>
                )}
              </div>

              <Link href="/case-studies" onClick={() => setIsMenuOpen(false)}>
                Case Studies
              </Link>
              <Link href="/blog" onClick={() => setIsMenuOpen(false)}>
                Blog
              </Link>
              <div className="fancy-border">
                <Link
                  href="/contact#contact-section"
                  className="relative z-10 bg-orange-600 text-white font-bold mx-auto justify-center py-2 text-lg rounded-full flex items-center gap-2 hover:bg-transparent hover:text-white transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
