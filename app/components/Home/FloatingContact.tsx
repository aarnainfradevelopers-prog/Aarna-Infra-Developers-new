
"use client";

import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

export default function FloatingContact() {
  const whatsappNumber = "919959354255";
  const phoneNumber = "917337317289";

  const handleAIAssistant = () => {
    // AI Assistant functionality - you can add chatbot or other features here
    alert("AI Assistant - Coming Soon!");
  };

  return (
    <>
      {/* Left Side - WhatsApp & Call (Mobile Priority - High z-index) */}
      <div className="fixed bottom-6 left-4 z-[90] flex flex-col gap-3 sm:left-6">
        {/* WhatsApp */}
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            "Hi Aarna Infra Developers, I am interested in your properties."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="WhatsApp"
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white transition-all duration-300 hover:scale-110 hover:shadow-2xl active:scale-95 sm:h-12 sm:w-12"
        >
          <FaWhatsapp size={26} className="sm:w-6 sm:h-6" />
          <span className="sr-only">Contact us on WhatsApp</span>
        </a>

        {/* Call */}
        <a
          href={`tel:+${phoneNumber}`}
          aria-label="Call Aarna Infra Developers"
          title="Call Us"
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-maroon shadow-lg ring-2 ring-white transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:bg-maroon-dark active:scale-95 sm:h-12 sm:w-12"
        >
          <FaPhoneAlt size={20} className="text-white sm:w-[18px] sm:h-[18px]" />
          <span className="sr-only">Call Aarna Infra Developers</span>
        </a>
      </div>

      {/* Right Side - AI Assistant (Gemini Style) */}
      <div className="fixed bottom-6 right-4 z-[90] sm:right-6">
        <button
          type="button"
          onClick={handleAIAssistant}
          aria-label="AI Assistant - Get instant help"
          title="AI Assistant"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C8F4DD] text-[#183323] shadow-lg ring-2 ring-white transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:bg-[#B5EFD0] active:scale-95 sm:h-12 sm:w-12"
        >
          <HiSparkles size={26} className="sm:w-6 sm:h-6" />
          <span className="sr-only">Open AI Assistant</span>
        </button>
      </div>
    </>
  );
}
