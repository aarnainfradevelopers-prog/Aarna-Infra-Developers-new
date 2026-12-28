"use client";

import { useEffect, useState } from "react";
import ContactForm from "../contact/ContactForm";

export default function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dismissed =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("aarna_enquiry_popup_dismissed") === "1";

    if (dismissed) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("aarna_enquiry_popup_dismissed", "1");
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleClose();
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-olive-dark/60 p-4 backdrop-blur-sm sm:items-end sm:justify-end sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
            className="relative w-full max-w-[400px] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-gold/40 bg-pearl shadow-2xl animate-slide-in-right sm:mb-16"
          >
            <div className="relative border-b border-gold/35 bg-[#1E5238] px-5 py-4">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close contact form"
                className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full text-xl text-pearl/90 transition hover:bg-pearl/15 hover:text-pearl"
              >
                ×
              </button>
              <div className="pr-10">
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                  BUSINESS ENQUIRY
                </span>
                <h2
                  id="contact-popup-title"
                  className="font-serif mt-1 text-lg font-bold leading-tight text-pearl"
                >
                  Tell Us About Your Requirements
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ivory/85">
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
