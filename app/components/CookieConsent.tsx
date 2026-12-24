"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const COOKIE_KEY = "cookieConsent";
const listeners = new Set<() => void>();

function subscribeCookieConsent(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === COOKIE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getCookieSnapshot(): boolean {
  try {
    return !localStorage.getItem(COOKIE_KEY);
  } catch {
    return false;
  }
}

function getCookieServerSnapshot(): boolean {
  return false;
}

export default function CookieConsent() {
  const isVisible = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieSnapshot,
    getCookieServerSnapshot
  );

  const handleAccept = () => {
    try {
      localStorage.setItem(COOKIE_KEY, "accepted");
    } catch {
      // Ignore storage restrictions
    }
    listeners.forEach((notify) => notify());
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 right-4 z-50 max-w-xs rounded-lg bg-[#731D30] p-4 text-white shadow-lg md:bottom-28">
      <p className="mb-3 text-xs">
        We use cookies to enhance your experience.
        <Link
          href="/privacy-policy"
          className="mt-1 block underline hover:text-gray-200"
        >
          Privacy Policy
        </Link>
      </p>
      <button
        type="button"
        onClick={handleAccept}
        className="w-full rounded bg-white px-4 py-1.5 text-sm font-semibold text-[#731D30] transition-colors hover:bg-gray-100"
      >
        OK
      </button>
    </div>
  );
}
