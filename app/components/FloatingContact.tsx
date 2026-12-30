"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Send, X } from "lucide-react";
import ContactForm from "../contact/ContactForm";

function GeminiSparkIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11 2C11.8 7.3 14.7 10.2 20 11C14.7 11.8 11.8 14.7 11 20C10.2 14.7 7.3 11.8 2 11C7.3 10.2 10.2 7.3 11 2Z"
        fill="currentColor"
      />
      <path
        d="M19 15.5C19.35 17.45 20.55 18.65 22.5 19C20.55 19.35 19.35 20.55 19 22.5C18.65 20.55 17.45 19.35 15.5 19C17.45 18.65 18.65 17.45 19 15.5Z"
        fill="#E6C98A"
      />
    </svg>
  );
}
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "919959354255";
const PHONE_NUMBER = "+919959354255";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  cta?: { label: string; href: string };
  showContactForm?: boolean;
}

const isSiteVisitIntent = (text: string) =>
  /\b(book|schedule|arrange|request)\b.*\b(site\s*visit|visit|appointment)\b|\bbook a visit\b|\bsite visit form\b/i.test(
    text
  );

const QUICK_PROMPTS = [
  "Golden Terra details & approvals",
  "Plot sizes & bank loan",
  "Explore all projects",
  "Book a site visit",
];

export default function FloatingContact() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Warm greetings from Aarna Infra Developers. How may we assist you today with our residential plots, villas, apartments, farmlands, HMDA/RERA approvals, or scheduling a site visit?",
      cta: { label: "View Golden Terra", href: "/projects/Golden-Terra" },
    },
  ]);

  const feedRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(0);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Aarna Infra Developers, I am interested in your properties."
  )}`;

  useEffect(() => {
    if (!assistantOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAssistantOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [assistantOpen]);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, assistantOpen]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    msgCounterRef.current += 1;
    const stamp = msgCounterRef.current;
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, role: "user", text: trimmed },
    ]);
    setInput("");

    if (isSiteVisitIntent(trimmed)) {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${stamp}`,
          role: "assistant",
          text: "Please fill out the contact form below to schedule your site visit. Our team will contact you shortly.",
          showContactForm: true,
        },
      ]);
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          conversationHistory: messages
            .filter((msg) => msg.id !== "welcome")
            .map((msg) => ({ role: msg.role, content: msg.text })),
        }),
      });
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${stamp}`,
          role: "assistant",
          text: response.ok
            ? data.message
            : data.error ||
              "Sorry, I encountered an error. Please use the Call button or visit our Contact page.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${stamp}`,
          role: "assistant",
          text: "Sorry, I'm having trouble connecting. Please try again or reach us via our Contact page.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendPrompt(input);
  };

  return (
    <>
      {/* Mobile: Call and WhatsApp on the left */}
      <div
        role="region"
        aria-label="Mobile quick contact shortcuts"
        className="fixed bottom-4 left-3 z-[90] flex flex-col gap-3 md:hidden"
        style={{ bottom: "max(4rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Aarna Infra Developers on WhatsApp"
          title="Chat on WhatsApp"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.32)] transition hover:scale-105 hover:shadow-[0_10px_28px_rgba(37,211,102,0.4)] active:scale-95"
        >
          <FaWhatsapp aria-hidden="true" className="h-6 w-6" />
          <span className="sr-only">WhatsApp</span>
        </a>

        <a
          href={`tel:${PHONE_NUMBER}`}
          aria-label="Call Aarna Infra Developers"
          title="Call Aarna Infra Developers"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#10B981] text-white shadow-[0_8px_24px_rgba(16,185,129,0.32)] transition hover:scale-105 hover:shadow-[0_10px_28px_rgba(16,185,129,0.4)] active:scale-95"
        >
          <FaPhoneAlt aria-hidden="true" className="h-5 w-5" />
          <span className="sr-only">Call Aarna Infra Developers</span>
        </a>
      </div>

      {/* Mobile: AI Assistant on the right */}
      <div
        className="fixed bottom-4 right-3 z-[90] md:hidden"
        style={{ bottom: "calc(max(1rem, env(safe-area-inset-bottom)) + 0.5rem)" }}
      >
        <div className="relative flex flex-col items-end">
          {!assistantOpen && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[#E6C98A]/55 animate-ping"
            />
          )}
          <button
            type="button"
            onClick={() => setAssistantOpen((prev) => !prev)}
            aria-expanded={assistantOpen}
            aria-controls="aarna-ai-assistant"
            aria-label={assistantOpen ? "Close AI Assistant" : "Open AI Assistant"}
            className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 active:scale-95 ${
              assistantOpen
                ? "border-white bg-olive-dark text-white shadow-lg"
                : "border-[#E6C98A] bg-gradient-to-br from-[#237a52] via-[#14532d] to-[#0b381e] text-white shadow-[0_0_24px_rgba(230,201,138,0.65),0_8px_22px_rgba(20,83,45,0.45)] ring-4 ring-[#E6C98A]/45 hover:scale-105"
            }`}
          >
            {assistantOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <GeminiSparkIcon className="h-7 w-7 text-[#F9F6EF] drop-shadow-[0_1px_4px_rgba(230,201,138,0.5)]" />
            )}
            {!assistantOpen && (
              <span className="pointer-events-none absolute -top-2 -left-2 inline-flex items-center gap-1 rounded-full border border-[#E6C98A] bg-[#731D30] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#F9F6EF] shadow-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399] animate-pulse" />
                Ask AI
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop: Contact & WhatsApp on Bottom-Left */}
      <div
        role="region"
        aria-label="Quick contact shortcuts"
        className="fixed bottom-6 left-6 z-[90] hidden flex-col gap-3 md:flex"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat on WhatsApp"
          className="group flex h-14 w-14 items-center justify-center rounded-full border-2 border-pearl bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.32)] transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_28px_rgba(37,211,102,0.4)] active:scale-95"
        >
          <FaWhatsapp aria-hidden="true" className="h-6 w-6" />
          <span className="sr-only">Contact us on WhatsApp</span>
        </a>

        <a
          href={`tel:${PHONE_NUMBER}`}
          aria-label="Call Aarna Infra Developers"
          title="Call our team"
          className="group flex h-14 w-14 items-center justify-center rounded-full border-2 border-pearl bg-[#10B981] text-white shadow-[0_8px_24px_rgba(16,185,129,0.32)] transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_28px_rgba(16,185,129,0.4)] active:scale-95"
        >
          <FaPhoneAlt aria-hidden="true" className="h-5 w-5" />
          <span className="sr-only">Call Aarna Infra Developers</span>
        </a>
      </div>

      {/* Desktop: AI Assistant Trigger on Bottom-Right */}
      <div className="fixed bottom-6 right-6 z-[90] hidden md:flex md:items-center md:gap-3">
        {!assistantOpen && (
          <button
            type="button"
            onClick={() => setAssistantOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#E6C98A] bg-[#731D30] px-4 py-2 text-xs font-bold tracking-wide text-[#F9F6EF] shadow-[0_6px_20px_rgba(115,29,48,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5d1626]"
          >
            <span className="h-2 w-2 rounded-full bg-[#34d399] animate-pulse" />
            <span>Ask Aarna AI</span>
          </button>
        )}

        <div className="relative">
          {!assistantOpen && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[#E6C98A]/55 animate-ping"
            />
          )}
          <button
            type="button"
            onClick={() => setAssistantOpen((prev) => !prev)}
            aria-expanded={assistantOpen}
            aria-controls="aarna-ai-assistant"
            aria-label={assistantOpen ? "Close Aarna AI Assistant" : "Open Aarna AI Assistant"}
            className={`group relative flex h-16 w-16 items-center justify-center rounded-full border-[3px] transition-all duration-300 active:scale-95 ${
              assistantOpen
                ? "border-white bg-olive-dark text-white shadow-xl hover:scale-105"
                : "border-[#E6C98A] bg-gradient-to-br from-[#237a52] via-[#14532d] to-[#0b381e] text-white shadow-[0_0_30px_rgba(230,201,138,0.7),0_10px_28px_rgba(20,83,45,0.45)] ring-4 ring-[#E6C98A]/55 hover:scale-105"
            }`}
          >
            {assistantOpen ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <GeminiSparkIcon className="h-8 w-8 text-[#F9F6EF] drop-shadow-[0_2px_6px_rgba(230,201,138,0.55)] transition-transform duration-300 group-hover:rotate-12" />
            )}
          </button>
        </div>
      </div>

      {/* Interactive Aarna AI Property Assistant Drawer (Right-Aligned) */}
      {assistantOpen && (
        <aside
          id="aarna-ai-assistant"
          role="dialog"
          aria-label="Aarna AI Property Assistant"
          className="fixed bottom-20 left-3 right-3 z-[95] flex max-h-[82dvh] flex-col overflow-hidden rounded-3xl border border-gold/50 bg-pearl shadow-2xl md:bottom-24 md:left-auto md:right-6 md:w-[400px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-gold/35 bg-olive-dark px-5 py-4 text-pearl">
            <div className="flex items-center gap-3">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gold/60 bg-[#730302] shadow-sm">
                <Image
                  src="/img/Logo.jpg"
                  alt="Aarna Infra Developers logo"
                  fill
                  unoptimized
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-serif text-base font-bold leading-tight text-pearl">
                  Aarna AI Assistant
                </p>
                <p className="text-[11px] font-medium text-emerald-200">
                  Instant Project &amp; Site Visit Guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAssistantOpen(false)}
              aria-label="Close Aarna AI Assistant"
              className="flex h-9 w-9 items-center justify-center rounded-full text-pearl/85 transition hover:bg-pearl/15 hover:text-pearl"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={feedRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-ivory/75 p-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-xs sm:text-[13px] ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-olive text-paper"
                      : "rounded-bl-sm border border-bronze/30 bg-paper text-ink"
                  }`}
                >
                  {msg.text}
                </div>

                {msg.cta && msg.role === "assistant" && (
                  <Link
                    href={msg.cta.href}
                    onClick={() => setAssistantOpen(false)}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-olive/30 bg-sage px-3.5 py-1.5 text-xs font-bold text-olive transition hover:border-olive hover:bg-olive hover:text-paper"
                  >
                    <span>{msg.cta.label}</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                )}

                {msg.showContactForm && msg.role === "assistant" && (
                  <div className="mt-2.5 w-full rounded-2xl border border-gold/45 bg-paper p-3.5 shadow-sm">
                    <p className="mb-2 text-xs font-extrabold text-ink">
                      Book a Site Visit
                    </p>
                    <ContactForm
                      compact
                      source="AI Assistant - Book a Site Visit"
                      submitLabel="Book Site Visit"
                      messagePlaceholder="Preferred project, date & requirements"
                    />
                  </div>
                )}
              </div>
            ))}

            {isSending && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-gold/30 bg-pearl px-4 py-3 shadow-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-olive [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-olive [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-olive [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}

            {/* Quick Prompt Suggestions */}
            <div className="pt-1">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                Quick Topics
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendPrompt(prompt)}
                    disabled={isSending}
                    className="rounded-full border border-bronze/40 bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink transition hover:border-olive hover:bg-sage hover:text-olive disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-gold/30 bg-pearl p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about plots, HMDA, RERA, site visits..."
              aria-label="Ask Aarna AI Assistant"
              disabled={isSending}
              className="min-h-[42px] flex-1 rounded-xl border border-bronze/40 bg-ivory/70 px-3.5 py-2 text-xs text-ink placeholder:text-muted focus:border-olive disabled:opacity-60 sm:text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-olive text-paper transition hover:bg-olive-dark disabled:opacity-45"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
