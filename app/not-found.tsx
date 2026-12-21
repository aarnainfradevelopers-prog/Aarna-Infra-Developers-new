import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 Not Found | Aarna Infra Developers",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-16 text-body">
      <section className="mx-auto w-full max-w-3xl rounded-3xl border border-gold/35 bg-pearl p-8 text-center shadow-lg sm:p-12">
        {/* Company branding */}
        <Link
          href="/"
          aria-label="Aarna Infra Developers home"
          className="inline-block overflow-hidden rounded-2xl border border-gold/45 bg-[#730302] shadow-sm"
        >
          <Image
            src="/img/Logo.jpg"
            alt="Aarna Infra Developers"
            width={540}
            height={540}
            unoptimized
            className="mx-auto h-28 w-28 object-cover sm:h-32 sm:w-32"
          />
        </Link>

        {/* 404 message */}
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-maroon">
          Aarna Infra Developers
        </p>

        <h1 className="font-serif mt-3 text-7xl font-bold leading-none text-maroon sm:text-8xl">
          404
        </h1>

        <h2 className="font-serif mt-5 text-2xl font-bold text-ink sm:text-3xl">
          Oops! Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">
          The page you are looking for does not exist or has been moved.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Link href="/" className="btn-royal-primary">
            Go Back to Home
          </Link>

          <Link href="/projects" className="btn-royal-outline">
            Explore Projects
          </Link>

          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-gold/40 bg-ivory px-6 py-3 text-sm font-semibold text-ink transition hover:border-maroon hover:text-maroon"
          >
            Contact Us
          </Link>
        </div>

        {/* Contact details */}
        <div className="mt-10 border-t border-gold/25 pt-6">
          <p className="font-serif font-bold text-ink">Need assistance?</p>

          <div className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
            <Link href="/contact" className="font-semibold text-maroon hover:underline">
              Contact Advisory Desk
            </Link>

            <a
              href="mailto:info@aarnainfradevelopers.com"
              className="break-all font-medium text-body hover:text-maroon"
            >
              info@aarnainfradevelopers.com
            </a>
          </div>

          <a
            href="https://wa.me/919959354255"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-maroon px-6 py-3 text-sm font-bold text-pearl transition hover:bg-maroon-dark"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
