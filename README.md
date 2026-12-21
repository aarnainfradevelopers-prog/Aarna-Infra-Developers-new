# Aarna Infra Developers

Official real estate web platform for **Aarna Infra Developers** (*"Building Dreams. Delivering Excellence."*), built with **Next.js 16.5**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Key Features

- **Property Categories**: Dedicated sections for Open Plots (`/openplots`), Villas & Houses (`/villas-houses`), Farmlands (`/farmlands`), and Apartments (`/apartments`).
- **Project Showcase (`/projects`)**: Detailed landing pages for residential plots, villas, apartments, and managed farmlands including:
  - **Open Plots**: Golden Terra (Shadnagar, NH-44), Magadha (Kadthal), Green Meadows (Balanagar), Golden City (Sadashivpet, NH-65), Srinivasam (Future City vicinity)
  - **Villas & Apartments**: Fortune Sonthalia Sky Villas (Kokapet), SLN Sundaram Palm Villas (Bonguluru), Myscape Songs Of The Sun (Financial District), Prestige Spring Heights (Budvel), The Prestige City (Rajendra Nagar)
  - **Managed Farmlands**: Golden Farm (Balanagar), Oxy Flora (Nednur, Srisailam Highway)
- **Aarna AI Assistant (`app/api/chat/route.ts` & `app/components/FloatingContact.tsx`)**:
  - Highlighted floating AI Property Concierge powered by the Google Gemini API (`@google/generative-ai`) with automatic model fallback and local knowledge retrieval (`app/lib/site-knowledge.json`).
  - Answers project, location, approval (HMDA / DTCP / TG RERA), and site visit inquiries while politely declining off-topic requests.
- **HMDA Master Plan & Editorial Guides**: Interactive HMDA Master Plan 2031 reference (`/hmda-master-plan`) and buyer guides under `/blogs`.
- **Site Visit & Lead Capture**: Floating WhatsApp & Call shortcuts, delayed consultation modal (`ContactPopup.tsx`), channel partner onboarding (`/channel-partner`), and career openings (`/career`).
- **SEO Footer Directory (`app/components/Footer.tsx`)**: Structured internal links across Hyderabad growth corridors, project types, and buyer guides.

---

## Tech Stack

- **Framework**: Next.js `16.5.2` (App Router)
- **UI & Styling**: React `19.3`, Tailwind CSS `v4`, Framer Motion, Lucide React, React Icons
- **Typography & Palette**: Lora (display/headings) & Inter (body), Ivory (`#f5f1e9`), Paper (`#fffdfa`), Olive/Forest Green (`#405448` / `#14532d`), Maroon (`#751d32`), Gold/Bronze accents
- **AI & Forms**: Google Gemini API (`@google/generative-ai`), EmailJS (`@emailjs/browser`)
- **Language**: TypeScript `5`

---

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create `.env.local` in `Aarna-Infra-Developers-new/`:
   ```env
   GEMINI_API_KEY=your-gemini-api-key
   NODE_ENV=development
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run knowledge` | Rebuilds the local AI knowledge index (`scripts/build-knowledge.mjs`) |
| `npm run build` | Builds the optimized production bundle |
| `npm run start` | Serves the production build |

---

## Contact

- **Website**: [aarnainfradevelopers.com](https://aarnainfradevelopers.com)
- **Office**: #101, Road No: 10, Kakatiya Hills, Madhapur, Hyderabad – 500081, Telangana
- **Phone**: +91 99593 54255
- **Email**: info@aarnainfradevelopers.com
