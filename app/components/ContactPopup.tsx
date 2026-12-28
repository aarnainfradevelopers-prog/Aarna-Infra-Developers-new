"use client";

import { useEffect, useRef, useState } from "react";
import ContactForm from "../contact/ContactForm";

export default function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);
  const lastClosedAtRef = useRef(0);

  useEffect(() => {
    lastClosedAtRef.current = Date.now();

    const interval = window.setInterval(() => {
      if (!isOpenRef.current && Date.now() - lastClosedAtRef.current >= 15000) {
        setIsOpen(true);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const handleClose = () => {
    lastClosedAtRef.current = Date.now();
    setIsOpen(false);
  };

  useEffect(() => {
    isOpenRef.current = isOpen;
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
          className="fixed inset-0 z-[100] flex items-end justify-end bg-black/60 p-3 backdrop-blur-[2px] sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
            className="relative w-full max-w-md max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#B59054]/30 bg-white p-5 shadow-2xl sm:max-w-lg sm:max-h-[calc(100dvh-3rem)] sm:p-6"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact form"
              className="absolute right-4 top-3.5 flex h-9 w-9 items-center justify-center rounded-full text-2xl text-[#857A70] transition hover:bg-black/5 hover:text-[#292321]"
            >
              &times;
            </button>

            <h2
              id="contact-popup-title"
              className="pr-10 text-xl font-extrabold text-[#292321] sm:text-2xl"
            >
              Tell Us About Your Requirements
            </h2>

            <p className="mt-1 text-xs leading-5 text-[#857A70] sm:text-sm">
              Share your property requirements and our team will reach out.
            </p>

            <div className="mt-4">
              <ContactForm />
            </div>
          </section>
        </div>
      )}
    </>
  );
}
