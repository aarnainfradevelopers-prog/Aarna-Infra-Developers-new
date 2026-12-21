"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

const PHONE = "+919959354255";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Properties", href: "/projects" },
  { label: "Channel Partner", href: "/channel-partner" },
  { label: "Careers", href: "/career" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const setMobileOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setOpenPath((prevOpenPath) => {
      const currentlyOpen = prevOpenPath === pathname;
      const nextOpen =
        typeof value === "function" ? value(currentlyOpen) : value;
      return nextOpen ? pathname : null;
    });
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-20">
        <nav
          className="flex h-[72px] items-center justify-between gap-4 sm:h-[94px]"
          aria-label="Main navigation"
        >
          {/* Logo & Centered Corporate Lockup */}
          <Link
            href="/"
            aria-label="Aarna Infra Developers home"
            className="flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <Image
              src="/img/Logo.jpg"
              alt="Aarna Infra Developers logo"
              width={54}
              height={54}
              unoptimized
              priority
              className="h-11 w-11 shrink-0 rounded-xl object-cover shadow-sm sm:h-[54px] sm:w-[54px]"
            />
            <span className="flex flex-col items-center text-center leading-none">
              <strong className="font-sans block text-[14px] font-extrabold uppercase tracking-[0.1em] text-ink sm:text-[17px]">
                Aarna Infra
              </strong>
              <span className="mt-1 flex items-center justify-center gap-1.5">
                <span aria-hidden="true" className="h-px w-2.5 bg-bronze/70 sm:w-3.5" />
                <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.24em] text-maroon sm:text-[9.5px]">
                  Developers
                </span>
                <span aria-hidden="true" className="h-px w-2.5 bg-bronze/70 sm:w-3.5" />
              </span>
              <span className="mt-1 block whitespace-nowrap text-[8.5px] font-extrabold tracking-[0.02em] text-[#14532d] sm:text-[10px]">
                Building Dreams. Delivering Excellence.
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-4 xl:flex 2xl:gap-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-semibold whitespace-nowrap tracking-[0.02em] transition-colors hover:text-bronze ${
                  isActive(item.href) ? "text-bronze" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA button */}
          <Link
            href="/contact"
            className="hidden min-h-[48px] items-center justify-center gap-6 rounded-[3px] border border-olive bg-olive px-6 text-[13px] font-bold text-white transition-colors hover:bg-olive-dark xl:inline-flex"
          >
            Book a site visit
            <span aria-hidden="true">↗</span>
          </Link>

          {/* Mobile: call + menu buttons */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={`tel:${PHONE}`}
              aria-label="Call Aarna Infra Developers"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ivory text-olive transition-colors hover:bg-sage"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ivory text-olive transition-colors hover:bg-sage"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile navigation panel */}
        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-paper shadow-elevated xl:hidden"
          >
            <nav className="px-5 py-3 sm:px-6" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between border-b border-line/70 py-3.5 text-[15px] font-semibold transition-colors last:border-b-0 ${
                    isActive(item.href) ? "text-bronze" : "text-ink"
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-bronze">
                    →
                  </span>
                </Link>
              ))}

              <div className="grid gap-3 py-4">
                <Link
                  href="/contact"
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] bg-olive px-6 text-sm font-bold text-white transition-colors hover:bg-olive-dark"
                >
                  Book a site visit
                  <span aria-hidden="true">↗</span>
                </Link>
                <a
                  href={`tel:${PHONE}`}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] border border-olive px-6 text-sm font-bold text-olive transition-colors hover:bg-sage"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Our Team
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
