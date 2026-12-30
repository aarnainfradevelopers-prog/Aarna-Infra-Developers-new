"use client";

import Link from "next/link";
import ContactForm from "./ContactForm";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/contact`;

const HIGHLIGHTS = [
  { value: "24–48 Hrs", label: "Response Time" },
  { value: "Mon–Sat", label: "9 AM – 9 PM" },
  { value: "Madhapur", label: "Office Location" },
  { value: "Site Visits", label: "By Appointment" },
];

const FAQS = [
  {
    q: "How can I contact Aarna Infra Developers?",
    a: "You can call +91 99593 54255 or +91 73373 17289, email info@aarnainfradevelopers.com, or visit our office at 101, Road No. 10, Kakatiya Hills, Guttala_Begumpet, Jayakesav Avenue, Madhapur, Hyderabad, Telangana 500081. You can also message us on WhatsApp using the floating button on this page.",
  },
  {
    q: "What are your office hours?",
    a: "Our team is generally available Monday to Saturday, 9 AM to 9 PM. Site visits can be scheduled by appointment on these days. For urgent enquiries outside these hours, WhatsApp is usually the fastest way to reach us.",
  },
  {
    q: "Do you charge for site visits?",
    a: "Site visits for listed projects are coordinated free of charge. Contact our team with your preferred dates and locations, and we will help arrange a visit so you can see the project, layout and surroundings in person.",
  },
  {
    q: "Where is your office located in Hyderabad?",
    a: "Our office is at 101, Road No. 10, Kakatiya Hills, Guttala_Begumpet, Jayakesav Avenue, Madhapur, Hyderabad, Telangana 500081. You can view the location on the Google Map embedded on this page for directions.",
  },
  {
    q: "How quickly will I get a response to my enquiry?",
    a: "Most enquiries are responded to within 24–48 hours on business days. If your matter is urgent, calling us directly is the fastest way to get a response.",
  },
  {
    q: "Can I visit the site before buying a plot or villa?",
    a: "Yes. We recommend site visits before any purchase decision. Our team coordinates visits with you and can walk you through the layout, surroundings and access roads during the visit.",
  },
  {
    q: "What property types does Aarna Infra Developers offer?",
    a: "We list open plots, villas, apartments, farmland & Commercial Properties across Hyderabad and nearby areas including Shadnagar, Kadthal, Kothur, Kollur, Mokila, Tellapur and Madhapur. Project availability changes, so contact our team to confirm current options.",
  },
  {
    q: "Do you support NRI buyers?",
    a: "Yes. Many NRI and out-of-state buyers explore property with us remotely. We can share project details, coordinate site visits through a trusted contact and help guide the documentation review process.",
  },
  {
    q: "Can I get a bank loan for a plot or apartment?",
    a: "Several banks and housing finance companies offer loans for approved plots and apartments. Our team can help coordinate information, but loan eligibility, funding and approval terms should be confirmed directly with your preferred lender.",
  },
  {
    q: "How do I request a callback?",
    a: "Click the 'Request a Call Back' button on this page, fill in your name, email, phone number and a brief message, and submit. Our team will contact you within 24–48 hours on business days.",
  },
];

declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      parameters?: Record<string, string>,
    ) => void;
  }
}



export default function ContactClient() {
 

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteUrl}/#organization`,
    name: "Aarna Infra Developers",
    url: siteUrl,
    logo: `${siteUrl}/assets/img/Logo.jpg`,
    image: `${siteUrl}/assets/img/Logo.jpg`,
    telephone: "+91-9959354255",
    email: "info@aarnainfradevelopers.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "101, Road No. 10, Kakatiya Hills, Guttala_Begumpet, Jayakesav Avenue, Madhapur",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "17.4440149",
      longitude: "78.3965193",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "21:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-9959354255",
        contactType: "Customer Support",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Telugu"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-7337317289",
        contactType: "Sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Telugu"],
      },
    ],
    sameAs: [
      "https://www.facebook.com/aarnainfradevelopers",
      "https://twitter.com/Aarnainfradev",
      "https://www.instagram.com/aarnainfradevelopers/",
      "https://www.youtube.com/@aarnainfradevelopers",
      "https://www.linkedin.com/in/aarnainfra-developers-29ab30200",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: pageUrl,
      },
    ],
  };

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}#contact`,
    name: "Contact Aarna Infra Developers",
    description:
      "Contact Aarna Infra Developers for residential plots, apartments, villas and real estate projects in Hyderabad. Call, email or visit our Madhapur office.",
    url: pageUrl,
    inLanguage: "en-IN",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Aarna Infra Developers",
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const schemas = [
    organizationSchema,
    breadcrumbSchema,
    contactPageSchema,
    faqSchema,
  ];

  return (
    <main
      className={`overflow-hidden bg-[#F9F6EF] text-[#292321]`}
    >
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}

      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-4 sm:pt-6 lg:pt-7">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

        <div className="mx-auto grid w-full max-w-7xl gap-6 px-5 pb-6 sm:px-8 sm:pb-7 lg:grid-cols-12 lg:items-stretch lg:gap-6 lg:px-12 lg:pb-8">
          {/* Left: Consultation Image Card (same size as Contact Form, all 3 people visible) */}
          <div className="order-3 relative lg:order-1 lg:col-span-4">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xl shadow-black/10">
              <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-[#f5f1e9]">
                <img
                  src="/img/contact-consultation.jpg"
                  alt="Three people having a property consultation at Aarna Infra Developers Madhapur office, Hyderabad"
                  className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
                  fetchPriority="high"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
                    Madhapur Office
                  </p>

                  <p className="mt-1.5 text-lg font-extrabold text-[#292321] sm:text-xl">
                    Every Day · 9 AM to 9 PM
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#5D554F] sm:text-sm">
                    Open Sundays · Site Visits Available by Appointment
                  </p>
                </div>

                <div className="mt-4 border-t border-black/10 pt-3 text-xs leading-5 text-[#5D554F]">
                  <span className="font-bold text-[#292321]">Address:</span>{" "}
                  #101, Road No: 10, Jaya Kesav Avenue, Kakatiya Hills,
                  Madhapur, Hyderabad 500081.
                </div>
              </div>
            </div>
          </div>

          {/* Middle: Contact Content */}
          <div className="order-1 flex flex-col justify-center text-center lg:order-2 lg:col-span-4 lg:px-2 lg:text-left">
            <div className="mx-auto mb-3 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#780202]/20 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#780202] sm:text-xs lg:mx-0">
              <span className="h-2 w-2 rounded-full bg-[#780202]" />
              Aarna Infra Developers
            </div>

            <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#857A70]">
              We&apos;re Here to Help
            </p>

            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#292321] sm:text-4xl lg:text-[34px] xl:text-[38px]">
              Contact Us
              <span className="mt-1 block text-[#780202]">
                Aarna Infra Developers
              </span>
            </h1>

            <p className="mx-auto mt-3.5 max-w-md text-sm leading-6 text-[#5D554F] sm:text-[15px] lg:mx-0">
              Contact Aarna Infra Developers for residential plots,
              apartments, villas and farmland in Hyderabad. Our team helps
              answer your questions, arrange site visits and share project
              details.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              <a
                href="tel:+919959354255"
                className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#780202] px-5 py-2 text-xs font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#5f0202] sm:text-sm"
              >
                <span aria-hidden="true">☎</span>
                Call 9959354255
              </a>

              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-maroon bg-maroon px-5 py-2 text-xs font-semibold text-white transition hover:border-maroon-dark hover:bg-maroon-dark sm:text-sm"
              >
                Chat on WhatsApp
              </a>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#857A70] lg:justify-start"
            >
              <Link href="/" className="transition hover:text-[#780202]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#780202]">Contact</span>
            </nav>
          </div>

          {/* Right: Contact Form (same size as Image) */}
          <div className="order-2 relative lg:order-3 lg:col-span-4">
            <div className="relative flex h-full flex-col justify-center rounded-3xl border border-black/10 bg-white p-5 shadow-xl shadow-black/10 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
                Send a Message
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-[#292321] sm:text-2xl">
                Send Us a Message
              </h2>

              <p className="mt-1 text-xs leading-5 text-[#857A70]">
                Fill out the form and our team will get back to you within 24–48
                hours.
              </p>

              <div className="mt-3.5">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#780202] via-[#B59054] to-[#780202]" />
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl shadow-black/5 md:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => (
            <div
              key={item.value}
              className={`px-4 py-6 text-center transition hover:bg-[#B59054]/20 sm:px-6 sm:py-6 ${
                index !== 0 ? "border-l border-black/10" : ""
              }`}
            >
              <p className="text-xl font-black tracking-tight text-[#780202] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs font-medium leading-5 text-[#5D554F] sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="px-5 py-5 sm:px-8 sm:py-7 lg:px-12 lg:py-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Get in Touch
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Ways to Reach Us
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              Choose the contact method that works best for you — call, email,
              visit our office or message us on WhatsApp.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <article className="group rounded-2xl border border-black/10 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B59054]/40 bg-[#F4ECDD] text-2xl text-[#780202]">
                ⌖
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#292321]">
                Address
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#5D554F]">
                #101, Road No: 10, Jaya Kesav Avenue, Kakatiya Hills, Madhapur,
                Hyderabad, Telangana 500081.
              </p>
              <p className="mt-2 text-sm font-semibold text-[#5D554F]">
                Phone:{" "}
                <a
                  href="tel:+919959354255"
                  className="text-[#780202] hover:underline"
                >
                  +91 99593 54255
                </a>
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=101+Road+No.+10+Jaya+Kesav+Avenue+Kakatiya+Hills+Madhapur+Hyderabad+Telangana+500081"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-bold text-[#405448] hover:underline"
              >
                Get Directions ↗
              </a>
            </article>

            <article className="group rounded-2xl border border-black/10 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B59054]/40 bg-[#F4ECDD] text-2xl text-[#780202]">
                ✉
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#292321]">
                Email Us
              </h3>
              <a
                href="mailto:info@aarnainfradevelopers.com"
                className="mt-2 inline-block break-all text-sm text-[#5D554F] hover:text-[#780202]"
              >
                info@aarnainfradevelopers.com
              </a>
            </article>

            <article className="group rounded-2xl border border-black/10 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B59054]/40 bg-[#F4ECDD] text-2xl text-[#780202]">
                ☎
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#292321]">
                Call Us
              </h3>
              <div className="mt-2 space-y-1 text-sm">
                <a
                  href="tel:+917337317289"
                  className="block text-[#5D554F] hover:text-[#780202]"
                >
                  +91 73373 17289
                </a>
                <a
                  href="tel:+919959354255"
                  className="block text-[#5D554F] hover:text-[#780202]"
                >
                  +91 99593 54255
                </a>
              </div>
            </article>

            <article className="group rounded-2xl border border-black/10 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-2xl text-white">
                ◉
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#292321]">
                WhatsApp Us
              </h3>
              <p className="mt-2 text-sm text-[#5D554F]">
                Have a property enquiry?
              </p>
              <a
                href="https://wa.me/919959354255"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-semibold text-[#780202] hover:underline"
              >
                Start a conversation
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* MAP */}
     <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
  <div className="mx-auto max-w-7xl">
    {/* Google Maps */}
    <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
      <div className="border-b border-black/10 p-6">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
          Visit Us
        </p>

        <h2 className="mt-3 text-2xl font-extrabold text-[#292321] sm:text-3xl">
          Find Us on the Map
        </h2>

        <p className="mt-2 text-sm text-[#857A70]">
          View our office location in Madhapur, Hyderabad.
        </p>
      </div>

      <iframe
        title="Aarna Infra Developers office map — Jaya Kesav Avenue, Madhapur"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d951.5819649730126!2d78.39651936954749!3d17.44401499896579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91fab879e293%3A0x75c9f309b2e44267!2sJaya%20Kesav%20Avenue!5e0!3m2!1sen!2sin!4v1770558404007!5m2!1sen!2sin"
        className="h-[384px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  </div>
</section>




      {/* SEO CONTENT */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-6 sm:p-10 lg:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
              Contact Guide
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Contact Aarna Infra Developers in Hyderabad
            </h2>

            <div className="mt-5 space-y-6 text-base leading-8 text-[#5D554F]">
              <p>
                If you are looking for residential open plots, villas,
                apartments, farmland or Commercial Properties in Hyderabad and
                nearby areas, our team is here to help. Aarna Infra Developers
                works with buyers to share project details, coordinate site
                visits and guide the property search — whether you are a
                first-time buyer, an investor, or an NRI exploring options
                remotely.
              </p>

              <p>
                You can reach us by phone at{" "}
                <a
                  href="tel:+919959354255"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  +91 99593 54255
                </a>{" "}
                or{" "}
                <a
                  href="tel:+917337317289"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  +91 73373 17289
                </a>
                , email{" "}
                <a
                  href="mailto:info@aarnainfradevelopers.com"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  info@aarnainfradevelopers.com
                </a>
                , or visit our office in Madhapur. Our team is available
                Monday to Saturday, 9 AM to 9 PM, and responds to most
                enquiries within 24–48 hours.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                Our Office in Madhapur, Hyderabad
              </h3>

              <p>
                Our office is located at 101, Road No. 10, Kakatiya Hills,
                Guttala_Begumpet, Jayakesav Avenue, Madhapur, Hyderabad,
                Telangana 500081. Madhapur is part of
                Hyderabad&apos;s IT and business corridor, making it convenient
                to visit us from Gachibowli, HITEC City, Kondapur, Jubilee
                Hills, Banjara Hills and other parts of the city.
              </p>

              <p>
                If you are visiting for a specific project discussion, we
                recommend calling ahead so we can ensure the right team member
                is available and prepare the project documents you need.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                What Our Team Can Help With
              </h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Project information:</strong> Details about listed
                  open plot, villa, apartment and farmland projects across
                  Hyderabad and nearby areas.
                </li>
                <li>
                  <strong>Site visits:</strong> Coordination for site visits so
                  you can see the project, layout and surroundings in person.
                </li>
                <li>
                  <strong>Documentation guidance:</strong> Information about
                  approvals, title records and registration details from
                  verified project data.
                </li>
                <li>
                  <strong>Loan coordination:</strong> Guidance on connecting
                  with banks and housing finance companies for plot and
                  apartment loans.
                </li>
                <li>
                  <strong>NRI support:</strong> Remote coordination for NRI
                  buyers through documented project information and site-visit
                  arrangements.
                </li>
                <li>
                  <strong>Channel partnership:</strong> Registration and
                  onboarding for real estate agents interested in promoting our
                  projects.
                </li>
              </ul>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                Locations We Serve
              </h3>

              <p>
                We list projects across Hyderabad and nearby growth corridors
                including Shadnagar, Kadthal, Sadashivpet, Jadcherla, Kothur,
                Balanagar, Kollur, Mokila, Tellapur, Shamshabad, Madhapur and
                Gachibowli. Availability changes as projects progress, so
                contact our team to confirm current options in your preferred
                area.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                Prefer WhatsApp or a Callback?
              </h3>

              <p>
                If you prefer a quick conversation, message us on WhatsApp
                using the floating button on this page, or click the
                &quot;Request a Call Back&quot; button below to leave your
                details. Our team will contact you within 24–48 hours on
                business days.
              </p>

              <p>
                For urgent enquiries, calling us directly at{" "}
                <a
                  href="tel:+919959354255"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  +91 99593 54255
                </a>{" "}
                is the fastest way to reach us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Answers
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Contact FAQs
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              Quick answers to common questions about reaching our team,
              office hours and site visits.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-black/10 bg-white px-5 py-4 sm:px-6 sm:py-5"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#292321] marker:hidden">
                  <span>{f.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CBD8CE] bg-[#EFF3EF] text-lg font-bold text-[#285641] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#5D554F]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
     <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12">
  <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-black/10 bg-white px-6 py-6 sm:px-10 sm:py-6 lg:px-16 lg:py-7">
    <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
    <div className="absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

    <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
          Let&apos;s Find Your Perfect Property
        </p>

        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#292321] sm:text-4xl lg:text-5xl">
          Ready to Talk Property?
        </h2>

        <p className="mt-5 max-w-xl leading-7 text-[#5D554F] sm:text-lg">
          Speak with our team about residential plots, apartments,
          villas and other real estate projects in Hyderabad.
        </p>
      </div>

      <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
        <a
          href="https://wa.me/919959354255?text=Hello%2C%20I%20would%20like%20to%20request%20a%20callback%20about%20your%20properties."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 text-center font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#780202]"
        >
          Request a Call Back
        </a>

        <a
          href="https://wa.me/919959354255?text=Hello%2C%20I%20am%20interested%20in%20your%20real%20estate%20projects%20in%20Hyderabad.%20Please%20share%20the%20details."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 bg-white px-7 py-3 text-center font-bold text-[#780202] transition hover:border-[#780202] hover:bg-[#780202] hover:text-white"
        >
          Enquire Now
        </a>
      </div>
    </div>
  </div>
</section>
    

      {/* POPUP DIALOG */}
     
    </main>
  );
}