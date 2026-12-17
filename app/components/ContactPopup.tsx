
"use client";

import { useEffect, useState } from "react";
import { Montserrat } from "next/font/google";
import ContactForm from "../contact/ContactForm";


const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export default function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsOpen(true);
    }, 25000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div
          className={`${montserrat.className} fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
            className="fixed bottom-24 right-4 z-50 w-[calc(100%-2rem)] max-w-[400px] overflow-hidden rounded-xl bg-white shadow-2xl animate-slide-in-right sm:right-6"
          >
            <div className="relative bg-gradient-to-br from-maroon to-maroon-dark px-5 py-4">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close contact form"
                className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full text-2xl text-white/90 transition hover:bg-white/10 hover:text-white focus-visible:outline-none"
              >
                ×
              </button>
              <div className="pr-8">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-gold">
                  BUSINESS ENQUIRY
                </span>
                <h2 id="contact-popup-title" className="mt-1 text-lg font-bold leading-tight text-white">
                  Tell Us About Your Requirements
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-white/85">
                  Complete the form below
                </p>
              </div>
            </div>

            <div className="p-5">
              <ContactForm />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
