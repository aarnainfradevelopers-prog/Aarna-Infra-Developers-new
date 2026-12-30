"use client";

import { useEffect, useRef, useState } from "react";
import ContactForm from "../contact/ContactForm";

const POPUP_INTERVAL_MS = 20000;

function isUserBusyWithFormOrAssistant(): boolean {
  if (document.getElementById("aarna-ai-assistant")) {
    return true;
  }

  const openDialogs = document.querySelectorAll('[role="dialog"]');
  for (const dialog of openDialogs) {
    if (dialog.id !== "contact-popup-dialog") {
      return true;
    }
  }

  const active = document.activeElement;
  if (
    active instanceof HTMLElement &&
    !active.closest("#contact-popup-dialog") &&
    active.matches("input, textarea, select, [contenteditable='true']")
  ) {
    return true;
  }

  const fields = document.querySelectorAll<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >("form input, form textarea, form select");
  for (const field of fields) {
    if (field.closest("#contact-popup-dialog")) continue;
    if (field instanceof HTMLInputElement) {
      if (
        field.type === "hidden" ||
        field.type === "submit" ||
        field.type === "button" ||
        field.tabIndex === -1
      ) {
        continue;
      }
      if (field.type === "checkbox" || field.type === "radio") {
        if (field.checked) return true;
        continue;
      }
      if (field.value.trim().length > 0) return true;
    } else if (field.value.trim().length > 0) {
      return true;
    }
  }

  return false;
}

export default function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);
  const lastClosedAtRef = useRef(0);

  useEffect(() => {
    lastClosedAtRef.current = Date.now();

    const markActivity = (event: Event) => {
      if (isOpenRef.current) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        !target.closest("#contact-popup-dialog") &&
        (target.closest("#aarna-ai-assistant") ||
          target.closest("form") ||
          target.matches("input, textarea, select, [contenteditable='true']"))
      ) {
        lastClosedAtRef.current = Date.now();
      }
    };

    document.addEventListener("focusin", markActivity, true);
    document.addEventListener("input", markActivity, true);
    document.addEventListener("change", markActivity, true);

    const interval = window.setInterval(() => {
      if (isOpenRef.current) return;
      if (isUserBusyWithFormOrAssistant()) {
        lastClosedAtRef.current = Date.now();
        return;
      }
      if (Date.now() - lastClosedAtRef.current >= POPUP_INTERVAL_MS) {
        setIsOpen(true);
      }
    }, 1000);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("focusin", markActivity, true);
      document.removeEventListener("input", markActivity, true);
      document.removeEventListener("change", markActivity, true);
    };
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
            id="contact-popup-dialog"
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
