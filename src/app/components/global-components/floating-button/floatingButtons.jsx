'use client';

import { useEffect, useState } from 'react';
import { Phone, Mail, ArrowUp } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Link from 'next/link';
import ChatWidget from '../chatbot/ChatWidget';

export default function FloatingButtons() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3">
      <ChatWidget />

      {/* Phone Button */}
      <Link
        href="tel:+33633913816"
        aria-label="Call Us"
        className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 transition"
      >
        <Phone size={22} />
      </Link>

      {/* WhatsApp Button */}
      <Link
        href="https://api.whatsapp.com/send/?phone=33633913816"
        target="_blank"
        aria-label="WhatsApp"
        className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition"
      >
        <FaWhatsapp size={22} />
      </Link>

      {/* Email Button */}
      <Link
        href="mailto:sales@crescenticdigital.com"
        aria-label="Email Us"
        className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 transition"
      >
        <Mail size={22} />
      </Link>

      {/* Scroll to Top */}
      {showScroll && (
        <button
          onClick={handleScrollTop}
          aria-label="Scroll to Top"
          className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 transition"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
