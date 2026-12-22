'use client';

import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const hasAccepted = localStorage.getItem('cookieConsent');
    if (!hasAccepted) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 right-4 z-50 bg-[#731D30] text-white p-4 shadow-lg rounded-lg max-w-xs md:bottom-28">
      <p className="text-xs mb-3">
        We use cookies to enhance your experience.
        <a 
          href="/privacy-policy" 
          className="underline ml-1 hover:text-gray-200 block mt-1"
        >
          Privacy Policy
        </a>
      </p>
      <button
        onClick={handleAccept}
        className="w-full bg-white text-[#731D30] px-4 py-1.5 rounded text-sm font-semibold hover:bg-gray-100 transition-colors"
      >
        OK
      </button>
    </div>
  );
}
