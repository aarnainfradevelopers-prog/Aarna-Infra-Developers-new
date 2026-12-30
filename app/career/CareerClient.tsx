"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { postCrmLead } from "../lib/crmLead";

const siteUrl = "https://aarnainfradevelopers.com";
const pageUrl = `${siteUrl}/career`;

const JOBS = [
  {
    id: "sales-executive-plots",
    title: "Sales Executive — Open Plots",
    department: "Sales",
    type: "Full-Time",
    location: "Madhapur, Hyderabad",
    experience: "Min. 2 Years",
    description:
      "Drive plot sales across Shadnagar, Kadthal, Kothur and nearby corridors. Handle client enquiries, coordinate site visits and close sales with support from our documentation team.",
    skills: ["Lead Handling", "Site Visits", "Client Relations", "Telugu/English"],
  },
  {
    id: "sales-executive-villas",
    title: "Sales Executive — Villas & Apartments",
    department: "Sales",
    type: "Full-Time",
    location: "Madhapur, Hyderabad",
    experience: "Min. 2 Years",
    description:
      "Sell villa and apartment projects across Hyderabad. Meet buyers, understand requirements and present the right projects from our portfolio with clear documentation and pricing.",
    skills: ["Villa Sales", "Apartment Sales", "Negotiation", "CRM"],
  },
  {
    id: "marketing-executive",
    title: "Marketing Executive",
    department: "Marketing",
    type: "Full-Time",
    location: "Madhapur, Hyderabad",
    experience: "Min. 2 Years",
    description:
      "Plan and execute digital and offline campaigns for plot, villa and apartment projects. Coordinate with the sales team to track leads and measure campaign performance.",
    skills: ["Digital Marketing", "Meta Ads", "Google Ads", "Content"],
  },
  {
    id: "site-coordinator",
    title: "Site Coordinator",
    department: "Operations",
    type: "Full-Time",
    location: "Shadnagar / Field",
    experience: "Min. 2 Years",
    description:
      "Coordinate site visits for prospective buyers, ensure layout and boundary markings are ready and support the sales team during on-site meetings at our project locations.",
    skills: ["Field Coordination", "Site Visits", "Local Knowledge", "Telugu"],
  },
  {
    id: "channel-partner-manager",
    title: "Channel Partner Manager",
    department: "Sales",
    type: "Full-Time",
    location: "Hyderabad",
    experience: "Min. 2 Years",
    description:
      "Build and manage a network of real estate channel partners. Onboard new partners, share project details and coordinate partner-led sales with our team.",
    skills: ["Partner Management", "B2B Sales", "Networking", "Real Estate"],
  },
  {
    id: "customer-support-executive",
    title: "Customer Support Executive",
    department: "Support",
    type: "Full-Time",
    location: "Madhapur, Hyderabad",
    experience: "Min. 2 Years",
    description:
      "Handle incoming enquiries via phone, WhatsApp and website. Share project information, book site visits and follow up with prospects through the sales cycle.",
    skills: ["Customer Service", "Communication", "CRM", "Follow-up"],
  },
  {
    id: "business-development-manager",
    title: "Business Development Manager",
    department: "Sales",
    type: "Full-Time",
    location: "Hyderabad",
    experience: "Min. 2 Years",
    description:
      "Identify new plot and villa projects, build relationships with landowners and developers, and help expand Aarna's project portfolio in Hyderabad and Telangana.",
    skills: ["Business Development", "Land Acquisition", "Negotiation", "Strategy"],
  },
  {
    id: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    department: "Marketing",
    type: "Internship",
    location: "Remote / Madhapur",
    experience: "Fresher",
    description:
      "Support our digital team with social media content, lead tracking and campaign reports. Learn digital marketing in the real estate sector with hands-on exposure.",
    skills: ["Social Media", "Content Creation", "Analytics", "Canva"],
  },
  {
    id: "hr-operations-manager",
    title: "HR & Operational Manager",
    department: "Operations",
    type: "Full-Time",
    location: "Madhapur, Hyderabad",
    experience: "Min. 2 Years",
    description:
      "Lead human resources and day-to-day company operations across recruitment, onboarding, attendance, office administration, cross-team workflow coordination and operational execution for our real estate projects. Minimum 2 years of experience required.",
    skills: ["HR Management", "Operations", "Recruitment", "Team Coordination"],
  },
];

const DEPARTMENTS = ["All", "Sales", "Marketing", "Operations", "Support"];

const BENEFITS = [
  {
    icon: "★",
    title: "Growth-Oriented Culture",
    description:
      "Work on real projects from day one. Learn the full lifecycle of real estate sales, marketing and operations with mentorship from senior team members.",
  },
  {
    icon: "₹",
    title: "Performance-Linked Earnings",
    description:
      "Attractive base salary plus performance-linked incentives for sales roles. Your earnings grow with your results.",
  },
  {
    icon: "⌂",
    title: "Prime Hyderabad Location",
    description:
      "Our office is in Madhapur — the heart of Hyderabad's IT and business corridor, with easy access from Gachibowli, HITEC City and Kondapur.",
  },
  {
    icon: "◉",
    title: "Learning & Development",
    description:
      "Regular training on project knowledge, sales processes, documentation and digital tools to help you grow in real estate.",
  },
  {
    icon: "▤",
    title: "Team Support",
    description:
      "You won't work in isolation. Our documentation, marketing and customer support teams are here to help you close every deal.",
  },
  {
    icon: "✓",
    title: "Direct Exposure",
    description:
      "Work directly with founders and senior leadership on live projects across Hyderabad and Telangana.",
  },
];

const PROCESS = [
  {
    number: "01",
    title: "Apply Online",
    description:
      "Submit your application through the form on this page along with your résumé and role of interest.",
  },
  {
    number: "02",
    title: "Resume Review",
    description:
      "Our HR team reviews your application and shortlists candidates based on role fit and experience.",
  },
  {
    number: "03",
    title: "Interview Round",
    description:
      "Shortlisted candidates are invited for an interview — virtual or in-person at our Madhapur office.",
  },
  {
    number: "04",
    title: "Offer & Onboarding",
    description:
      "Selected candidates receive an offer and go through a structured onboarding with our team.",
  },
];

const FAQS = [
  {
    q: "How do I apply for a job at Aarna Infra Developers?",
    a: "Browse the open positions on this page, click Apply against the role you're interested in, and submit the application form with your name, email, phone number, résumé and a brief message. Our HR team reviews applications and contacts shortlisted candidates for an interview.",
  },
  {
    q: "What is the minimum experience required?",
    a: "All full-time open positions listed on our careers page require a minimum of 2 years of relevant industry experience. Freshers may apply for our Digital Marketing Intern role.",
  },
  {
    q: "What is the work location?",
    a: "Our office is at 101, Road No. 10, Kakatiya Hills, Guttala_Begumpet, Jayakesav Avenue, Madhapur, Hyderabad, Telangana 500081. Some field roles, like Site Coordinator, involve working at project locations in Shadnagar, Kadthal or Kothur. All locations are mentioned against each role.",
  },
  {
    q: "What is the interview process?",
    a: "The process typically includes an application review, a shortlisting round and a personal interview (virtual or in-person). Depending on the role, you may have a second discussion with the reporting manager or a senior team member before an offer is made.",
  },
  {
    q: "Do you offer internships?",
    a: "Yes. We offer internships in digital marketing, sales and operations from time to time. Check the open positions list, or write to us at info@aarnainfradevelopers.com with your résumé and area of interest.",
  },
  {
    q: "Is the salary fixed or performance-based?",
    a: "Sales roles typically combine a base salary with performance-linked incentives. Non-sales roles have a fixed salary structure with annual reviews. The exact structure is discussed during the interview and confirmed in the offer.",
  },
  {
    q: "What documents do I need for onboarding?",
    a: "You'll need your updated résumé, PAN card, Aadhaar card, previous employment documents (if applicable), educational certificates and bank account details. Specific requirements are shared once an offer is made.",
  },
  {
    q: "Can I apply for more than one role?",
    a: "Yes. You can apply for multiple roles, but please apply for the role that best matches your experience and interests. Duplicate applications may slow the review process, so we recommend one application per candidate.",
  },
  {
    q: "How long does it take to hear back?",
    a: "Most applications are reviewed within 1–2 weeks. If your profile matches an open role, our HR team will contact you directly. Due to high volumes, we cannot respond to every application individually.",
  },
  {
    q: "Can I send my résumé directly by email?",
    a: "Yes. You can email your résumé to info@aarnainfradevelopers.com with the role you're interested in mentioned in the subject line. Using the form is faster because it routes your application directly to our HR team.",
  },
];

type PopupType = "apply" | "callback" | null;

const inputClass =
  "w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#292321] outline-none transition placeholder:text-[#292321]/55 focus:border-[#780202] focus:ring-2 focus:ring-[#780202]/10";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const MAX_INLINE_BASE64_BYTES = 2.5 * 1024 * 1024;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIndex = result.indexOf(",");
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read PDF."));
    reader.readAsDataURL(file);
  });
}

export default function CareerClient() {
  const [popup, setPopup] = useState<PopupType>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [activeDept, setActiveDept] = useState("All");
  const [selectedRole, setSelectedRole] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const startedAtRef = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  // State to hold dates after mount, avoiding new Date() during prerender.
  const [postedDate, setPostedDate] = useState<string>("");
  const [validThrough, setValidThrough] = useState<string>("");

  useEffect(() => {
    startedAtRef.current = Math.floor(Date.now() / 1000);

    const timerId = window.setTimeout(() => {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");

      setPostedDate(`${year}-${month}-${day}`);

      const expiry = new Date(year + 1, today.getMonth(), today.getDate());
      const expYear = expiry.getFullYear();
      const expMonth = String(expiry.getMonth() + 1).padStart(2, "0");
      const expDay = String(expiry.getDate()).padStart(2, "0");
      setValidThrough(`${expYear}-${expMonth}-${expDay}`);
    }, 0);

    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!popup) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) {
        setPopup(null);
        setMessage("");
        setSuccess(false);
        setResumeFile(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [popup, loading]);

  const filteredJobs = useMemo(() => {
    if (activeDept === "All") return JOBS;
    return JOBS.filter((j) => j.department === activeDept);
  }, [activeDept]);

  function openApply(roleTitle: string) {
    setSelectedRole(roleTitle);
    setPopup("apply");
    setMessage("");
    setSuccess(false);
    setResumeFile(null);
  }

  function openCallback() {
    setPopup("callback");
    setMessage("");
    setSuccess(false);
    setResumeFile(null);
  }

  function closePopup() {
    if (loading) return;
    setPopup(null);
    setMessage("");
    setSuccess(false);
    setResumeFile(null);
  }

  function handleResumeChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setResumeFile(null);
      return;
    }

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setMessage("Please upload your résumé as a PDF file (.pdf) only.");
      setSuccess(false);
      setResumeFile(null);
      event.target.value = "";
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setMessage("PDF résumé must be 5 MB or smaller.");
      setSuccess(false);
      setResumeFile(null);
      event.target.value = "";
      return;
    }

    setMessage("");
    setResumeFile(file);
  }

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading || !popup) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const rawDigits = String(data.get("phone") || "").replace(/\D/g, "");
    const phone =
      rawDigits.length === 12 && rawDigits.startsWith("91")
        ? rawDigits.slice(2)
        : rawDigits.length === 11 && rawDigits.startsWith("0")
          ? rawDigits.slice(1)
          : rawDigits;
    const role = String(data.get("role") || selectedRole || "").trim();
    const experience = String(data.get("experience") || "").trim();
    const coverMessage = String(data.get("message") || "").trim();

    if (name.length < 2) {
      setMessage("Please enter your full name.");
      setSuccess(false);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setMessage("Enter a valid 10-digit Indian mobile number.");
      setSuccess(false);
      return;
    }

    if (popup === "apply" && !resumeFile) {
      setMessage("Please upload your résumé in PDF format.");
      setSuccess(false);
      return;
    }

    if (honeypot) {
      setMessage("Application received.");
      setSuccess(true);
      return;
    }

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_CAREER_SERVICE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_CAREER_TEMPLATE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_CAREER_PUBLIC_KEY ||
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    setLoading(true);
    setMessage("");

    const appliedRole =
      popup === "apply"
        ? role || "General Application"
        : "HR Callback Request";
    const matchedJob =
      popup === "apply" ? JOBS.find((job) => job.title === appliedRole) : undefined;
    const department =
      matchedJob?.department ?? (popup === "apply" ? "General" : "HR");
    const jobLocation = matchedJob?.location ?? "Madhapur, Hyderabad";
    const jobType =
      matchedJob?.type ?? (popup === "apply" ? "Full-Time" : "Callback");
    const requiredExperience = matchedJob?.experience ?? "Open";
    const applicantExperience = experience || "Not specified";
    const jobSkills = matchedJob?.skills.join(", ") ?? "General";
    const applicationType =
      popup === "apply" ? "Job Application" : "HR Callback Request";
    const emailSubject =
      popup === "apply"
        ? `Career Application — ${appliedRole} (${department}) | ${name}`
        : `HR Callback Request | ${name}`;

    const subjectProject =
      popup === "apply"
        ? `Career [${department}] — ${appliedRole}`
        : "HR Callback Request";

    const resumeFileSize = resumeFile ? formatFileSize(resumeFile.size) : "";
    const resumeSummary = resumeFile
      ? `${resumeFile.name} (${resumeFileSize})`
      : "";

    const formattedMessage =
      popup === "apply"
        ? [
            `Application Type: ${applicationType}`,
            `Role Applied For: ${appliedRole}`,
            `Department: ${department}`,
            `Job Location: ${jobLocation} (${jobType})`,
            `Role Requirement: ${requiredExperience} | Key Skills: ${jobSkills}`,
            `Applicant Experience: ${applicantExperience}`,
            `Résumé PDF: ${resumeSummary}`,
            "",
            "Cover Note:",
            coverMessage,
          ].join("\n")
        : [
            `Application Type: ${applicationType}`,
            `Department: ${department}`,
            "",
            "Message:",
            coverMessage,
          ].join("\n");

    try {
      const resumeBase64 =
        popup === "apply" &&
        resumeFile &&
        resumeFile.size <= MAX_INLINE_BASE64_BYTES
          ? await fileToBase64(resumeFile)
          : undefined;

      const emailPromise =
        serviceId && templateId && publicKey
          ? emailjs.send(
              serviceId,
              templateId,
              {
                from_name: name,
                phone,
                from_email: email,
                role: appliedRole,
                department,
                job_location: jobLocation,
                job_type: jobType,
                required_experience: requiredExperience,
                applicant_experience: applicantExperience,
                experience: applicantExperience,
                job_skills: jobSkills,
                resume_file_name: resumeFile?.name || "",
                resume_file_size: resumeFileSize,
                resume_link: resumeSummary
                  ? `PDF Uploaded: ${resumeSummary}`
                  : "",
                cover_note: coverMessage,
                application_type: applicationType,
                email_subject: emailSubject,
                project: subjectProject,
                message: formattedMessage,
                submitted_at: new Date().toLocaleString("en-IN"),
              },
              { publicKey }
            )
          : Promise.reject(new Error("EmailJS is not configured."));

      const crmPromise = postCrmLead({
        name,
        phone,
        email,
        project: subjectProject,
        message: formattedMessage,
        source:
          popup === "apply"
            ? "Careers Portal Form"
            : "Careers HR Callback Form",
        role: appliedRole,
        department,
        experience: applicantExperience,
        resumeLink: resumeSummary
          ? `PDF Uploaded: ${resumeSummary}`
          : undefined,
        resumeFileName: resumeFile?.name,
        resumeFileSize: resumeFileSize || undefined,
        resumeMimeType: resumeFile ? "application/pdf" : undefined,
        resumeBase64,
        applicationType,
      });

      const [emailResult, crmResult] = await Promise.allSettled([
        emailPromise,
        crmPromise,
      ]);

      if (crmResult.status === "rejected") {
        console.error("Careers CRM submission failed:", crmResult.reason);
      }

      if (emailResult.status === "rejected") {
        console.error("Career EmailJS submission failed:", emailResult.reason);
      }

      if (
        emailResult.status === "rejected" &&
        crmResult.status === "rejected"
      ) {
        throw emailResult.reason;
      }

      setSuccess(true);
      setMessage(
        popup === "apply"
          ? "Thank you! Your application has been submitted. Our HR team will review it and contact you if there's a match."
          : "Thank you! Your callback request has been received. Our HR team will reach out soon."
      );
      form.reset();
      setResumeFile(null);
      if (resumeInputRef.current) {
        resumeInputRef.current.value = "";
      }

      if (typeof window !== "undefined" && "gtag" in window) {
        (
          window as Window & { gtag?: (...args: unknown[]) => void }
        ).gtag?.("event", "conversion", {
          send_to: "AW-457637666/abRICJT26e0BEKL-m9oB",
        });
      }
    } catch (error) {
      console.error("Career application submission failed:", error);
      setSuccess(false);
      setMessage(
        "We couldn't submit your application right now. Please try again or email info@aarnainfradevelopers.com."
      );
    } finally {
      setLoading(false);
    }
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Aarna Infra Developers",
    url: siteUrl,
    logo: `${siteUrl}/assets/img/Logo.jpg`,
    description:
      "Real estate company in Hyderabad offering residential plots, villas, apartments, farmland & Commercial Properties.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "101, Road No. 10, Kakatiya Hills, Guttala_Begumpet, Jayakesav Avenue, Madhapur",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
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
        name: "Career",
        item: pageUrl,
      },
    ],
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

  // Only build the job schema when dates are available on the client.
  const jobsSchema =
    postedDate && validThrough
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Open Positions at Aarna Infra Developers",
          numberOfItems: JOBS.length,
          itemListElement: JOBS.map((job, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "JobPosting",
              title: job.title,
              description: job.description,
              employmentType:
                job.type === "Internship" ? "INTERN" : "FULL_TIME",
              datePosted: postedDate,
              validThrough: validThrough,
              directApply: true,
              hiringOrganization: {
                "@type": "Organization",
                name: "Aarna Infra Developers",
                sameAs: siteUrl,
                logo: `${siteUrl}/assets/img/Logo.jpg`,
              },
              jobLocation: {
                "@type": "Place",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: job.location,
                  addressRegion: "Telangana",
                  addressCountry: "IN",
                },
              },
              experienceRequirements: {
                "@type": "OccupationalExperienceRequirements",
                monthsOfExperience: job.type === "Internship" ? 0 : 24,
              },
              skills: job.skills.join(", "),
              industry: "Real Estate",
            },
          })),
        }
      : null;

  const schemas = [
    organizationSchema,
    breadcrumbSchema,
    faqSchema,
    ...(jobsSchema ? [jobsSchema] : []),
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
      <section className="relative isolate overflow-hidden pt-5 sm:pt-6 lg:pt-8">
        <div className="absolute -right-24 top-10 -z-10 h-64 w-64 rounded-full border border-[#780202]/10 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#EFF3EF]/80 blur-3xl" />

        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-5 sm:px-8 sm:pb-6 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-12 lg:pb-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[#780202]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#780202] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#780202]" />
              Join Our Team
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#857A70]">
              Build Your Career in Real Estate
            </p>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#292321] sm:text-4xl md:text-5xl lg:text-5xl">
              Careers at
              <span className="mt-2 block text-[#780202]">
                Aarna Infra Developers
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D554F] sm:text-lg">
              Explore real estate career opportunities in Hyderabad — sales,
              marketing, site coordination, channel partnerships and support.
              Grow with a fast-moving team working on open plots, villas,
              apartments, farmland &amp; Commercial Properties projects.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#openings"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#780202] px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#780202]"
              >
                View Open Positions <ArrowIcon />
              </a>

              <button
                type="button"
                onClick={openCallback}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-black/20 bg-white px-7 py-3 font-semibold text-[#292321] transition hover:border-[#780202] hover:text-[#780202]"
              >
                <span aria-hidden="true">☎</span>
                Talk to HR
              </button>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#857A70]"
            >
              <Link href="/" className="transition hover:text-[#780202]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#780202]">Careers</span>
            </nav>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-[#B59054] sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/10">
              <img
                src="/img/team-advisory.jpg"
                alt="Real estate advisory and planning team at Aarna Infra Developers, Hyderabad"
                className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[430px] lg:h-[500px]"
                fetchPriority="high"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-black/50 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B59054]">
                  We&apos;re Hiring
                </p>
                <p className="mt-2 text-xl font-bold sm:text-2xl">
                  {JOBS.length} Open Roles
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Madhapur · Hyderabad · Field
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-2xl bg-[#B59054] sm:-bottom-7 sm:-right-5 sm:h-40 sm:w-40" />
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#780202] via-[#B59054] to-[#780202]" />
      </section>

      {/* WHY JOIN */}
      <section className="px-5 pb-5 pt-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Why Work With Us
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Why Build Your Career at Aarna
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              A culture that rewards ownership, learning and clear
              communication — with real projects from day one.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((item) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-black/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-xl sm:p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B59054]/40 bg-[#F4ECDD] text-2xl font-black text-[#780202]">
                  {item.icon}
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#292321]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#5D554F]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section
        id="openings"
        className="scroll-mt-24 px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-4">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              Open Positions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Current Job Openings
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              {JOBS.length} open roles across sales, marketing, operations and
              support. Click Apply to submit your application.
            </p>
          </div>

          <div className="mb-4 flex flex-wrap justify-center gap-2">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
                  activeDept === dept
                    ? "border-[#780202] bg-[#780202] text-white"
                    : "border-black/15 bg-white text-[#292321] hover:border-[#780202] hover:text-[#780202]"
                }`}
              >
                {dept} {dept === "All" ? `(${JOBS.length})` : ""}
              </button>
            ))}
          </div>

          <div className="grid gap-6">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="group rounded-2xl border border-black/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#780202]/30 hover:shadow-xl sm:p-8"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#F4ECDD] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#780202]">
                        {job.department}
                      </span>
                      <span className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-[11px] font-semibold text-[#5D554F]">
                        {job.type}
                      </span>
                      <span className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-[11px] font-semibold text-[#5D554F]">
                        {job.experience}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold text-[#292321] sm:text-2xl">
                      {job.title}
                    </h3>

                    <p className="mt-1 flex items-center gap-2 text-sm text-[#857A70]">
                      <span aria-hidden="true">⌖</span>
                      {job.location}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-[#5D554F]">
                      {job.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-[#5D554F]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
                    <button
                      type="button"
                      onClick={() => openApply(job.title)}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#780202] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#780202]"
                    >
                      Apply Now
                    </button>
                    <button
                      type="button"
                      onClick={openCallback}
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#780202]/30 bg-white px-6 py-2.5 text-sm font-bold text-[#780202] transition hover:border-[#780202] hover:bg-[#780202] hover:text-white"
                    >
                      Ask a Question
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-black/20 bg-white px-5 py-6 text-center">
              <h3 className="text-lg font-extrabold text-[#292321]">
                No openings in this department
              </h3>
              <p className="mt-2 text-sm text-[#857A70]">
                Send us your résumé anyway — we&apos;re always happy to hear
                from strong candidates.
              </p>
              <button
                type="button"
                onClick={() => openApply("General Application")}
                className="mt-4 rounded-full bg-[#780202] px-5 py-2.5 font-semibold text-white transition hover:bg-[#780202]"
              >
                Send General Application
              </button>
            </div>
          )}
        </div>
      </section>

      {/* HIRING PROCESS */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E6E3B]">
              How It Works
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Our Hiring Process
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              A straightforward process from application to onboarding — with
              clear communication at each stage.
            </p>
          </div>

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step) => (
              <li
                key={step.number}
                className="relative rounded-2xl border border-black/10 bg-white p-6 sm:p-7"
              >
                <span className="text-4xl font-black text-[#780202]/20">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-[#292321]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#5D554F]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SEO CONTENT */}
      <section className="px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-6 sm:p-10 lg:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E6E3B]">
              Career Guide
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#292321] sm:text-4xl lg:text-5xl">
              Real Estate Jobs in Hyderabad at Aarna Infra Developers
            </h2>

            <div className="mt-5 space-y-6 text-base leading-8 text-[#5D554F]">
              <p>
                Aarna Infra Developers is a Hyderabad-based real estate
                company working on open plots, villas, apartments, farmland
                &amp; Commercial Properties projects across the city and nearby
                growth corridors. As we grow, we&apos;re looking for talented
                people who want to build a career in real estate — whether
                you&apos;re an experienced sales professional, a creative
                marketer, or a fresher eager to learn the industry from the
                ground up.
              </p>

              <p>
                Our office is in Madhapur, one of Hyderabad&apos;s most
                connected business hubs, with easy access from Gachibowli,
                HITEC City, Kondapur and Jubilee Hills. Several field roles,
                such as Site Coordinator, involve working at project locations
                like Shadnagar, Kadthal and Kothur, which gives you on-ground
                exposure to how real estate projects actually operate.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                Roles We Hire For
              </h3>

              <p>
                We regularly hire for roles across sales, marketing, operations
                and customer support. Open positions include:
              </p>

              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Sales Executive — Open Plots:</strong> Handle client
                  enquiries, coordinate site visits and close plot sales across
                  Shadnagar, Kadthal and Kothur.
                </li>
                <li>
                  <strong>Sales Executive — Villas &amp; Apartments:</strong>{" "}
                  Present villa and apartment projects to buyers, manage
                  follow-ups and coordinate with documentation teams.
                </li>
                <li>
                  <strong>Marketing Executive:</strong> Plan and execute
                  digital and offline campaigns, track leads and measure
                  performance.
                </li>
                <li>
                  <strong>Site Coordinator:</strong> Manage site visits, layout
                  readiness and on-ground coordination at project locations.
                </li>
                <li>
                  <strong>Channel Partner Manager:</strong> Build and manage a
                  network of real estate partners and support partner-led
                  sales.
                </li>
                <li>
                  <strong>Customer Support Executive:</strong> Handle incoming
                  enquiries, share project details and schedule site visits.
                </li>
                <li>
                  <strong>Business Development Manager:</strong> Identify new
                  plot and villa projects and build relationships with
                  landowners and developers.
                </li>
                <li>
                  <strong>Digital Marketing Intern:</strong> Support social
                  media, content and campaign reporting for our projects.
                </li>
                <li>
                  <strong>HR &amp; Operational Manager:</strong> Oversee
                  recruitment, onboarding, team coordination, office
                  administration and day-to-day real estate operations
                  (minimum 2 years experience required).
                </li>
              </ul>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                Who We&apos;re Looking For
              </h3>

              <p>
                We look for candidates who are curious, reliable and
                comfortable working with clients. For sales roles, strong
                communication skills in English and Telugu (and ideally Hindi)
                make a big difference. For operations and support roles,
                attention to detail and follow-through matter more than prior
                experience. Freshers are welcome for several roles — we
                provide on-the-job training and mentorship so you can learn
                quickly.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                What to Expect When You Join
              </h3>

              <p>
                New team members go through a structured onboarding that covers
                our project portfolio, documentation processes, sales
                workflows and the tools we use. You&apos;ll work directly with
                senior team members and have access to the project, marketing
                and documentation teams whenever you need support. Over time,
                you&apos;ll build a strong understanding of real estate in
                Hyderabad — from land approvals and title documents to site
                visits and client handoff.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                How to Apply
              </h3>

              <p>
                Browse the open positions on this page and click{" "}
                <strong>Apply Now</strong> against the role that fits you best.
                You&apos;ll be asked to submit your name, email, phone number,
                résumé and a brief message. Our HR team reviews applications
                and contacts shortlisted candidates for an interview — virtual
                or in-person at our Madhapur office. You can also email your
                résumé directly to{" "}
                <a
                  href="mailto:info@aarnainfradevelopers.com"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  info@aarnainfradevelopers.com
                </a>{" "}
                with the role you&apos;re interested in mentioned in the
                subject line.
              </p>

              <h3 className="pt-4 text-xl font-bold text-[#292321] sm:text-2xl">
                Contact Our HR Team
              </h3>

              <p>
                Have a question about a role or the application process? Visit our{" "}
                <Link
                  href="/contact"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  Contact Us
                </Link>{" "}
                page, or email{" "}
                <a
                  href="mailto:info@aarnainfradevelopers.com"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  info@aarnainfradevelopers.com
                </a>
                . Our office is at 101, Road No. 10, Kakatiya Hills,
                Guttala_Begumpet, Jayakesav Avenue, Madhapur, Hyderabad,
                Telangana 500081 (Phone:{" "}
                <a
                  href="tel:+919959354255"
                  className="font-bold text-[#780202] underline underline-offset-4"
                >
                  099593 54255
                </a>
                ).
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
              Career FAQs
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5D554F] sm:text-lg">
              Quick answers to common questions about applying and working at
              Aarna Infra Developers.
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
                Ready to Join?
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#292321] sm:text-4xl lg:text-5xl">
                Send Us Your Application
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-[#5D554F] sm:text-lg">
                Don&apos;t see the perfect role? Send us your résumé anyway —
                we&apos;re always interested in meeting strong candidates.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <button
                type="button"
                onClick={() => openApply("General Application")}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#780202] px-7 py-3 font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#780202]"
              >
                Submit Application
              </button>

              <a
                href="mailto:info@aarnainfradevelopers.com?subject=Career%20Application%20%E2%80%94%20Aarna%20Infra"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#780202]/35 bg-white px-7 py-3 font-bold text-[#780202] transition hover:border-[#780202] hover:bg-[#780202] hover:text-white"
              >
                Email Résumé
              </a>
            </div>
          </div>
        </div>
      </section>

     
    

      {/* SIDE DRAWER POPUP */}
      {popup && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-end bg-black/60 p-3 backdrop-blur-[2px] sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) closePopup();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="career-modal-title"
            className="relative w-full max-w-md max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#B59054]/30 bg-white p-5 shadow-2xl sm:max-w-xl sm:max-h-[calc(100dvh-3rem)] sm:p-6"
          >
            <button
              type="button"
              onClick={closePopup}
              disabled={loading}
              aria-label="Close"
              className="absolute right-4 top-3.5 flex h-9 w-9 items-center justify-center rounded-full text-2xl text-[#857A70] transition hover:bg-black/5 hover:text-[#292321] disabled:opacity-40"
            >
              &times;
            </button>

            <h2
              id="career-modal-title"
              className="pr-10 text-xl font-extrabold text-[#292321] sm:text-2xl"
            >
              {popup === "apply" ? "Apply for a Role" : "Talk to Our HR Team"}
            </h2>

            <p className="mt-1 text-xs leading-5 text-[#857A70] sm:text-sm">
              {popup === "apply"
                ? "Submit your application and our HR team will review it."
                : "Share your details and we'll call you back."}
            </p>

            <form
              ref={formRef}
              onSubmit={submitApplication}
              className="mt-4 space-y-3"
            >
              <div
                aria-hidden="true"
                className="absolute -left-[10000px] h-px w-px overflow-hidden"
              >
                <label htmlFor="career-website">Website</label>
                <input
                  id="career-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  id="career-name"
                  name="name"
                  type="text"
                  aria-label="Full Name"
                  placeholder="Full Name *"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className={inputClass}
                />
                <input
                  id="career-phone"
                  name="phone"
                  type="tel"
                  aria-label="Mobile Number"
                  placeholder="Mobile Number (10-digit) *"
                  inputMode="numeric"
                  autoComplete="tel"
                  minLength={10}
                  maxLength={20}
                  required
                  className={inputClass}
                />
              </div>

              <div className={popup === "apply" ? "grid gap-3 sm:grid-cols-2" : ""}>
                <input
                  id="career-email"
                  name="email"
                  type="email"
                  aria-label="Email"
                  placeholder="Email *"
                  autoComplete="email"
                  required
                  maxLength={254}
                  className={inputClass}
                />

                {popup === "apply" && (
                  <input
                    id="career-exp"
                    name="experience"
                    type="text"
                    aria-label="Years of Experience"
                    placeholder="Years of Experience (e.g. 2 years)"
                    maxLength={50}
                    className={inputClass}
                  />
                )}
              </div>

              {popup === "apply" && (
                <>
                  <select
                    id="career-role"
                    name="role"
                    aria-label="Role Applying For"
                    required
                    defaultValue={selectedRole}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Role Applying For *
                    </option>
                    {selectedRole === "General Application" && (
                      <option value="General Application">
                        General Application
                      </option>
                    )}
                    {JOBS.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>

                  <div>
                    <input
                      ref={resumeInputRef}
                      id="career-resume"
                      name="resumeFile"
                      type="file"
                      aria-label="Upload Résumé PDF"
                      accept=".pdf,application/pdf"
                      onChange={handleResumeChange}
                      className="sr-only"
                    />
                    <div className="rounded-xl border border-dashed border-[#780202]/35 bg-[#F9F6EF] px-3.5 py-2.5">
                      {resumeFile ? (
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-[#292321]">
                              {resumeFile.name}
                            </p>
                            <p className="text-[11px] text-[#857A70]">
                              PDF · {formatFileSize(resumeFile.size)}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => resumeInputRef.current?.click()}
                              className="rounded-full border border-[#780202]/35 bg-white px-2.5 py-1 text-[11px] font-bold text-[#780202] transition hover:bg-[#780202] hover:text-white"
                            >
                              Change
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setResumeFile(null);
                                if (resumeInputRef.current) {
                                  resumeInputRef.current.value = "";
                                }
                              }}
                              className="rounded-full border border-black/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#5D554F] transition hover:bg-black/5"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => resumeInputRef.current?.click()}
                          className="flex w-full flex-wrap items-center justify-between gap-2 text-left"
                        >
                          <span className="inline-flex items-center gap-2 rounded-full bg-[#780202] px-3.5 py-1.5 text-xs font-bold text-white">
                            Upload Résumé (PDF) *
                          </span>
                          <span className="text-[11px] text-[#857A70]">
                            PDF only · Max 5 MB
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}

              <textarea
                id="career-message"
                name="message"
                aria-label="Message or Cover Note"
                rows={2}
                placeholder="Message / Cover Note *"
                required
                maxLength={2000}
                className={`${inputClass} resize-none`}
              />

              {message && (
                <p
                  role="status"
                  className={`rounded-lg p-2.5 text-xs ${
                    success
                      ? "bg-green-50 text-green-800"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {message}
                </p>
              )}

              {success ? (
                <button
                  type="button"
                  onClick={closePopup}
                  className="w-full rounded-full bg-[#780202] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#521220]"
                >
                  Close
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-[#780202] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#521220] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Submitting..." : "Submit Application"}
                </button>
              )}
            </form>
          </section>
        </div>
      )}
    </main>
  );
}