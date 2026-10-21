
"use client";

import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function FloatingContact() {
  const whatsappNumber = "919959354255";
  const phoneNumber = "917337317289";

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3">
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          "Hi Aarna Infra Developers, I am interested in your properties."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110"
      >
        <FaWhatsapp size={30} />
      </a>

      {/* Call */}
      <a
        href={`tel:+${phoneNumber}`}
        aria-label="Call Aarna Infra Developers"
        title="Call Us"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-transform duration-300 hover:scale-110"
      >
        <FaPhoneAlt size={23} />
      </a>
    </div>
  );
}
