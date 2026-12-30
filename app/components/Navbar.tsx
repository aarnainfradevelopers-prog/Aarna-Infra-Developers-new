"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";

const PHONE = "+919959354255";

const projectCategories = [
  { label: "All Projects", href: "/projects#projects" },
  { label: "Open Plots", href: "/projects?category=open-plots#projects" },
  { label: "Villas & Houses", href: "/projects?category=villas-houses#projects" },
  { label: "Apartments", href: "/projects?category=apartments#projects" },
  { label: "Farm Lands", href: "/projects?category=farm-lands#projects" },
];

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Channel Partner", href: "/channel-partner" },
  { label: "Careers", href: "/career" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const projectsDropdownRef = useRef<HTMLDivElement | null>(null);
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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        setProjectsMenuOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        projectsDropdownRef.current &&
        !projectsDropdownRef.current.contains(event.target as Node)
      ) {
        setProjectsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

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
            {navItems.map((item) =>
              item.label === "Projects" ? (
                <div
                  key={item.href}
                  ref={projectsDropdownRef}
                  className="relative"
                  onMouseEnter={() => setProjectsMenuOpen(true)}
                  onMouseLeave={() => setProjectsMenuOpen(false)}
                >
                  <div className="inline-flex items-center gap-1">
                    <Link
                      href={item.href}
                      onClick={() => setProjectsMenuOpen(false)}
                      className={`text-[13px] font-semibold whitespace-nowrap tracking-[0.02em] transition-colors hover:text-bronze ${
                        isActive(item.href) ? "text-bronze" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={projectsMenuOpen}
                      aria-haspopup="true"
                      aria-label="Filter projects by category"
                      onClick={() => setProjectsMenuOpen((prev) => !prev)}
                      className={`inline-flex cursor-pointer items-center justify-center rounded p-0.5 transition-colors hover:text-bronze ${
                        isActive(item.href) ? "text-bronze" : "text-ink"
                      }`}
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          projectsMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {projectsMenuOpen && (
                    <div className="absolute left-0 top-full z-50 w-52 pt-2">
                      <div className="rounded-xl border border-line bg-paper p-1.5 shadow-lg">
                        {projectCategories.map((cat) => (
                          <Link
                            key={cat.label}
                            href={cat.href}
                            onClick={() => setProjectsMenuOpen(false)}
                            className="block rounded-lg px-3 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-sage/60 hover:text-olive-dark"
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] font-semibold whitespace-nowrap tracking-[0.02em] transition-colors hover:text-bronze ${
                    isActive(item.href) ? "text-bronze" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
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
              {navItems.map((item) =>
                item.label === "Projects" ? (
                  <div
                    key={item.href}
                    className="border-b border-line/70 last:border-b-0"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setOpenPath(null)}
                        className={`flex-1 py-3.5 text-[15px] font-semibold transition-colors ${
                          isActive(item.href) ? "text-bronze" : "text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={mobileProjectsOpen}
                        aria-label="Toggle project categories"
                        onClick={() => setMobileProjectsOpen((prev) => !prev)}
                        className="flex h-10 w-10 items-center justify-center text-bronze"
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileProjectsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileProjectsOpen && (
                      <div className="space-y-1 pb-3 pl-3">
                        {projectCategories.map((cat) => (
                          <Link
                            key={cat.label}
                            href={cat.href}
                            onClick={() => {
                              setMobileProjectsOpen(false);
                              setOpenPath(null);
                            }}
                            className="block rounded-lg px-3 py-2 text-[13.5px] font-medium text-ink/85 hover:bg-sage/60 hover:text-olive-dark"
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenPath(null)}
                    className={`flex items-center justify-between border-b border-line/70 py-3.5 text-[15px] font-semibold transition-colors last:border-b-0 ${
                      isActive(item.href) ? "text-bronze" : "text-ink"
                    }`}
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-bronze">
                      →
                    </span>
                  </Link>
                )
              )}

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
