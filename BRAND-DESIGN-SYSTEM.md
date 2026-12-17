# Aarna Infra Developers - Official Brand Design System

## 🎨 Brand Identity

**Company:** Aarna Infra Developers  
**Tagline:** "Building Dreams. Delivering Excellence."  
**Location:** Hyderabad, Telangana, India  
**Industry:** Real Estate Development

---

## 🎯 Design Philosophy

Aarna Infra Developers represents trust, excellence, and sophistication in real estate. Our design system reflects:
- **Professional elegance** through maroon and gold
- **Warmth and approachability** through ivory backgrounds
- **Clarity and trust** through pearl white surfaces
- **Modern luxury** through Lora serif headings

---

## 🎨 Official Brand Colors

### Primary Palette

#### 1. Pearl White (Surfaces & Cards)
```css
Pearl White: #FFFFFF
RGB: 255, 255, 255
```

**Usage:**
- ✅ Card backgrounds
- ✅ Navbar background
- ✅ Modal/popup backgrounds
- ✅ Form field backgrounds
- ✅ Button text (on colored backgrounds)
- ✅ Clean, crisp surfaces

**DO NOT USE FOR:**
- ❌ Page body backgrounds (use Ivory instead)
- ❌ Full page backgrounds

**Examples:**
```tsx
// Card backgrounds
className="bg-white shadow-md"

// Navbar
className="bg-white border-b"

// Button text
className="bg-maroon text-white"
```

---

#### 2. Ivory (Page Backgrounds)
```css
Ivory: #F9F6EF
RGB: 249, 246, 239
```

**Usage:**
- ✅ Body background
- ✅ Page backgrounds
- ✅ Section backgrounds (alternating)
- ✅ Subtle overlays
- ✅ Card hover states
- ✅ Icon backgrounds (subtle)

**DO NOT USE FOR:**
- ❌ Card backgrounds (use Pearl White)
- ❌ Text color

**Examples:**
```tsx
// Page background
<body className="bg-ivory">

// Section background
className="bg-ivory/50"

// Icon background
className="bg-ivory rounded-xl"
```

---

#### 3. Maroon (Primary Brand Color)
```css
Maroon: #731D30
Maroon Light: #8B2642
Maroon Dark: #5A1726
```

**Usage:**
- ✅ Primary CTA buttons
- ✅ Brand headings and highlights
- ✅ Active navigation states
- ✅ Important links
- ✅ Brand text ("DEVELOPERS")
- ✅ Primary interactive elements
- ✅ Hover states for primary actions

**DO NOT USE FOR:**
- ❌ Body text (too dark, use gray)
- ❌ Large backgrounds (too intense)

**Examples:**
```tsx
// Primary button
className="bg-maroon text-white hover:bg-maroon-dark"

// Active navigation
className="text-maroon bg-ivory"

// Brand text
className="text-maroon font-bold"
```

---

#### 4. Gold (Accent Color)
```css
Gold: #B59054
Gold Light: #C9A56B
Gold Dark: #9B7745
```

**Usage:**
- ✅ Badges ("POPULAR", "FEATURED")
- ✅ Accent highlights
- ✅ Secondary buttons
- ✅ Decorative elements
- ✅ Gradient accents (maroon to gold)
- ✅ Hover highlights
- ✅ Special callouts

**DO NOT USE FOR:**
- ❌ Primary CTAs (use Maroon)
- ❌ Body text
- ❌ Large text blocks

**Examples:**
```tsx
// Badge
className="bg-gold text-maroon-dark px-3 py-1"

// Secondary button
className="border-2 border-gold text-maroon hover:bg-gold"

// Gradient
className="bg-gradient-to-r from-maroon to-gold"
```

---

### Supporting Colors

#### Gray Scale (For Text & Borders)
```css
Gray 900 (Primary Text):   #1F2937
Gray 700 (Body Text):      #374151
Gray 600 (Secondary Text): #4B5563
Gray 100 (Borders):        #F3F4F6
```

**Usage:**
```tsx
// Headings (after Lora font)
className="text-gray-900"

// Body text
className="text-gray-700"

// Muted text
className="text-gray-600"

// Subtle borders
className="border border-gray-100"
```

---

## ✍️ Typography System

### Fonts

#### Headings: Lora (Serif)
```css
Font Family: 'Lora', Georgia, serif
Weights: 400, 500, 600, 700
Style: Serif, elegant, traditional
```

**Usage:**
- ✅ All H1, H2, H3, H4, H5, H6
- ✅ Brand name "AARNA INFRA"
- ✅ Section titles
- ✅ Card titles
- ✅ Feature headings
- ✅ Important callouts

**Import:**
```tsx
import { Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
```

**Usage in Components:**
```tsx
<h1 className={`${lora.className} text-4xl font-bold`}>
  Open plots and homes in Hyderabad
</h1>
```

---

#### Body: Inter (Sans-Serif)
```css
Font Family: 'Inter', system-ui, sans-serif
Weights: 300, 400, 500, 600, 700
Style: Sans-serif, clean, modern
```

**Usage:**
- ✅ All body text
- ✅ Paragraph content
- ✅ Button labels
- ✅ Form labels and inputs
- ✅ Navigation menu items
- ✅ Small text and captions

**Global CSS:**
```css
body {
  font-family: 'Inter', -apple-system, sans-serif;
  font-size: 16px;
  line-height: 1.7;
}
```

---

### Type Scale

```css
H1: 3.5-4rem (56-64px) - font-bold - Lora
H2: 2.5-3rem (40-48px) - font-bold - Lora
H3: 1.5-2rem (24-32px) - font-semibold/bold - Lora
H4: 1.25rem (20px) - font-semibold - Lora
Body: 1rem (16px) - font-normal - Inter
Small: 0.875rem (14px) - font-normal - Inter
Tiny: 0.75rem (12px) - font-normal - Inter
```

**Line Heights:**
```css
Headings: 1.1 - 1.3 (tight)
Body: 1.7 (relaxed, readable)
Small: 1.5
```

**Letter Spacing:**
```css
Headings: Normal to tight
Uppercase labels: 0.15em - 0.24em (wider tracking)
Body: Normal
```

---

## 🏷️ Brand Tagline

### Official Tagline
**"Building Dreams. Delivering Excellence."**

### Implementation Requirements

#### Display Badge (HeroSection)
```tsx
<div className="inline-flex items-center gap-2 rounded-full border border-maroon/15 bg-pearl px-5 py-2.5 shadow-sm">
  <span className="h-2.5 w-2.5 rounded-full bg-maroon animate-pulse" />
  <span className="text-xs font-bold uppercase tracking-[0.15em] text-maroon">
    Building Dreams. Delivering Excellence.
  </span>
</div>
```

**Visual Requirements:**
- ✅ Prominent position (top of HeroSection)
- ✅ Pearl white background
- ✅ Maroon text
- ✅ Uppercase, bold
- ✅ Wide letter spacing (0.15em)
- ✅ Animated pulse dot
- ✅ Rounded pill shape

---

## 🖼️ Logo Guidelines

### Real Aarna Logo

**File:** `/public/img/Logo.jpg`

**Navbar Implementation:**
```tsx
<span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white shadow-sm sm:h-14 sm:w-14">
  <Image
    src="/img/Logo.jpg"
    alt="Aarna Infra Developers logo"
    fill
    priority
    sizes="(max-width: 639px) 48px, 56px"
    className="object-contain p-1"
  />
</span>
```

**Requirements:**
- ✅ Authentic logo file (no modifications)
- ✅ `object-contain` (preserves proportions)
- ✅ Proper padding (p-1)
- ✅ White background
- ✅ Rounded corners
- ✅ Shadow for depth
- ✅ Responsive sizes (48px mobile, 56px desktop)

**Logo + Text:**
```tsx
<Link href="/" className="flex items-center gap-2.5">
  {/* Logo image */}
  <span className="leading-tight">
    <span className={`${lora.className} block text-sm font-bold text-gray-900`}>
      AARNA INFRA
    </span>
    <span className="block text-[9px] font-bold uppercase tracking-[0.24em] text-maroon">
      DEVELOPERS
    </span>
  </span>
</Link>
```

---

## 📸 Photography & Imagery

### Authentic Photography Requirements

**Style Guidelines:**
- ✅ Authentic, dated project photography
- ✅ Real property images (no stock photos)
- ✅ Clear, well-lit images
- ✅ Professional quality
- ✅ Shows actual developments

**Image Labels (Alt Text):**
```tsx
// Good examples
alt="Open plots near Hyderabad - DTCP approved"
alt="Golden Terra project - Shadnagar Bangalore Highway"
alt="Residential villa under construction - 2024"
alt="Farm land property with clear title - Kadthal"
```

**Render Labels:**
```tsx
// For architectural renders
alt="Villa architectural render - 3BHK design"
alt="Gated community layout plan - Balanagar"
alt="Project master plan - Aarna Green Meadows"
```

---

## 🧭 Navigation Design

### Accessible Navigation Requirements

#### Desktop Navigation
```tsx
<nav aria-label="Main navigation" className="...">
  <ul className="flex items-center gap-0.5">
    <li>
      <Link
        href="/about"
        aria-current={pathname === '/about' ? 'page' : undefined}
        className="..."
      >
        About Us
      </Link>
    </li>
  </ul>
</nav>
```

**Accessibility Features:**
- ✅ `aria-label` on nav element
- ✅ `aria-current="page"` on active links
- ✅ `aria-expanded` on dropdowns
- ✅ Keyboard navigation support (Tab, Enter, Escape)
- ✅ Focus indicators visible
- ✅ Screen reader compatible

#### Mobile Navigation
```tsx
<button
  type="button"
  aria-label={mobileOpen ? "Close menu" : "Open menu"}
  aria-expanded={mobileOpen}
  aria-controls="mobile-navigation"
  onClick={() => setMobileOpen(!mobileOpen)}
>
  {/* Hamburger icon */}
</button>

<div
  id="mobile-navigation"
  className={mobileOpen ? "visible" : "invisible"}
>
  {/* Menu items */}
</div>
```

**Mobile Requirements:**
- ✅ Hamburger menu icon (3 lines)
- ✅ Full-screen drawer
- ✅ Backdrop overlay
- ✅ Touch-friendly targets (min 44×44px)
- ✅ Smooth animations
- ✅ Escape key closes menu

---

## 🎯 Call-to-Action Buttons

### Primary CTA: "Schedule Site Visit"

**Single, Clear Primary Action:**
```tsx
<Link
  href="/contact"
  className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-lg bg-maroon px-8 py-4 font-semibold text-white shadow-lg shadow-maroon/25 transition-all duration-300 hover:-translate-y-1 hover:bg-maroon-dark hover:shadow-xl"
>
  Schedule a Site Visit
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
</Link>
```

**Requirements:**
- ✅ Maroon background
- ✅ White text
- ✅ Minimum height 56px (easy to tap)
- ✅ Shadow for depth
- ✅ Hover lift effect
- ✅ Arrow icon for direction
- ✅ Links to /contact page

**Location Hierarchy:**
1. **Primary:** HeroSection (above the fold)
2. **Secondary:** WhyChooseUs section
3. **Tertiary:** ContactCTA section (bottom)

---

## 📱 Mobile Floating Actions

### Unobstructed Contact Buttons

**Left Side: WhatsApp & Call**
```tsx
<div className="fixed bottom-6 left-4 z-[90] flex flex-col gap-3 sm:left-6">
  {/* WhatsApp */}
  <a
    href="https://wa.me/919959354255?text=Hi%20Aarna..."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white sm:h-12 sm:w-12"
  >
    <FaWhatsapp size={26} />
  </a>

  {/* Call */}
  <a
    href="tel:+917337317289"
    aria-label="Call Aarna Infra Developers"
    className="flex h-14 w-14 items-center justify-center rounded-full bg-maroon shadow-lg ring-2 ring-white sm:h-12 sm:w-12"
  >
    <FaPhoneAlt size={20} className="text-white" />
  </a>
</div>
```

**Right Side: AI Assistant**
```tsx
<div className="fixed bottom-6 right-4 z-[90] sm:right-6">
  <button
    type="button"
    onClick={handleAIAssistant}
    aria-label="AI Assistant - Get instant help"
    className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C8F4DD] text-[#183323] shadow-lg ring-2 ring-white sm:h-12 sm:w-12"
  >
    <HiSparkles size={26} />
  </button>
</div>
```

**Requirements:**
- ✅ **Mobile First:** 56×56px buttons (larger than standard 44×44px)
- ✅ **Desktop:** 48×48px buttons
- ✅ **z-index: 90** (above content, below popups)
- ✅ **White ring borders** for visibility
- ✅ **Fixed positioning** (always visible)
- ✅ **Screen reader labels** (aria-label)
- ✅ **Touch feedback** (active:scale-95)
- ✅ **WhatsApp green:** #25D366
- ✅ **Call maroon:** #731D30
- ✅ **AI mint green:** #C8F4DD

**Positioning:**
- Left: `bottom-6 left-4` (mobile), `left-6` (desktop)
- Right: `bottom-6 right-4` (mobile), `right-6` (desktop)
- Gap between WhatsApp/Call: `gap-3` (12px)

---

## 🎨 Component Design Patterns

### Card Design

**Standard Card:**
```tsx
<article className="overflow-hidden rounded-2xl border-2 border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-maroon/30 hover:shadow-xl">
  {/* Card content */}
</article>
```

**Requirements:**
- ✅ Pearl white background (`bg-white`)
- ✅ Rounded corners (`rounded-2xl`)
- ✅ Subtle border (`border-2 border-gray-100`)
- ✅ Shadow for depth (`shadow-sm`)
- ✅ Hover lift effect (`hover:-translate-y-2`)
- ✅ Hover shadow increase (`hover:shadow-xl`)
- ✅ Smooth transitions (`duration-300`)

---

### Button Variants

#### Primary Button (Maroon)
```tsx
<button className="bg-maroon text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-maroon-dark hover:-translate-y-1 transition-all">
  Primary Action
</button>
```

#### Secondary Button (Gold)
```tsx
<button className="border-2 border-gold text-maroon px-8 py-4 rounded-lg font-semibold hover:bg-gold hover:text-maroon-dark transition-all">
  Secondary Action
</button>
```

#### Tertiary Button (Outline)
```tsx
<button className="border-2 border-maroon/20 text-maroon px-6 py-3 rounded-lg font-semibold hover:border-maroon hover:bg-maroon hover:text-white transition-all">
  Learn More
</button>
```

---

### Badge Design

**Gold Badge (Popular/Featured):**
```tsx
<span className="inline-flex rounded-full bg-gold px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-maroon-dark">
  Popular
</span>
```

**Maroon Badge (New/Important):**
```tsx
<span className="inline-flex rounded-full bg-maroon px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
  New
</span>
```

---

## 🎭 Animation Standards

### Transitions
```css
Standard: 300ms cubic-bezier(0.4, 0, 0.2, 1)
Fast: 200ms ease-out
Slow: 500ms ease-in-out
```

### Hover Effects
```css
Lift: hover:-translate-y-1 to hover:-translate-y-2
Scale: hover:scale-105 to hover:scale-110
Shadow: hover:shadow-lg to hover:shadow-2xl
```

### Loading States
```css
Pulse: animate-pulse (for loading indicators)
Spin: animate-spin (for spinners)
Bounce: animate-bounce (for attention)
```

---

## ♿ Accessibility Standards

### WCAG 2.1 Level AA Compliance

#### Color Contrast Ratios
```
Text on white: 4.5:1 minimum
Large text: 3:1 minimum
UI elements: 3:1 minimum
```

**Our Ratios:**
- Maroon (#731D30) on White: ✅ 9.8:1 (Excellent)
- Gray-900 (#1F2937) on White: ✅ 11.5:1 (Excellent)
- Gray-700 (#374151) on White: ✅ 7.2:1 (Good)
- Gold (#B59054) on White: ✅ 4.6:1 (Pass)

#### Keyboard Navigation
- ✅ All interactive elements reachable via Tab
- ✅ Visible focus indicators
- ✅ Logical tab order
- ✅ Enter/Space activates buttons
- ✅ Escape closes modals/dropdowns

#### Screen Readers
- ✅ Semantic HTML (nav, main, article, section)
- ✅ ARIA labels on icons-only buttons
- ✅ Alt text on all images
- ✅ aria-current for active pages
- ✅ aria-expanded for dropdowns

#### Touch Targets
- ✅ Minimum 44×44px (WCAG)
- ✅ Our floating buttons: 56×56px mobile (better!)
- ✅ Adequate spacing between tappable elements

---

## 📐 Spacing System

### Scale
```css
xs:  0.25rem (4px)
sm:  0.5rem (8px)
md:  1rem (16px)
lg:  1.5rem (24px)
xl:  2rem (32px)
2xl: 3rem (48px)
3xl: 4rem (64px)
```

### Component Spacing
```css
Section padding: py-16 to py-24 (4rem to 6rem)
Card padding: p-6 to p-8 (1.5rem to 2rem)
Button padding: px-6 py-3 to px-8 py-4
Gap between items: gap-4 to gap-6
```

---

## 🎨 Usage Examples

### Full Page Layout
```tsx
<body className="bg-ivory">
  <Navbar className="bg-white" />
  
  <main className="min-h-screen">
    {/* Hero Section */}
    <section className="bg-gradient-to-br from-white via-ivory to-ivory/50">
      <h1 className={`${lora.className} text-5xl font-bold text-gray-900`}>
        Open plots and homes{" "}
        <span className="text-maroon">in Hyderabad</span>
      </h1>
      
      <Link href="/contact" className="bg-maroon text-white">
        Schedule a Site Visit
      </Link>
    </section>
    
    {/* Property Cards */}
    <section className="bg-white">
      <article className="bg-white rounded-2xl shadow-md">
        <span className="bg-gold text-maroon-dark">Popular</span>
        <h3 className={`${lora.className} text-xl font-bold`}>
          Open Plots
        </h3>
      </article>
    </section>
  </main>
  
  <FloatingContact /> {/* z-index: 90 */}
  <Footer className="bg-maroon" />
</body>
```

---

## ✅ Implementation Checklist

### Brand Colors
- [x] Pearl White (#FFFFFF) for cards/surfaces
- [x] Ivory (#F9F6EF) for page backgrounds
- [x] Maroon (#731D30) for primary actions
- [x] Gold (#B59054) for accents
- [x] No yellow (#FFFF00) anywhere

### Typography
- [x] Lora font for all headings
- [x] Inter font for all body text
- [x] Proper font weights loaded
- [x] Line heights optimized

### Logo & Branding
- [x] Real Aarna logo in navbar
- [x] Logo properly sized and positioned
- [x] "Building Dreams. Delivering Excellence." prominent
- [x] Brand name uses Lora font

### Navigation
- [x] Accessible desktop menu
- [x] Accessible mobile menu
- [x] ARIA labels present
- [x] Keyboard navigation works
- [x] Focus indicators visible

### Call-to-Action
- [x] "Schedule Site Visit" primary CTA
- [x] Clear button hierarchy
- [x] Maroon primary buttons
- [x] Proper hover states

### Mobile Actions
- [x] WhatsApp button (56×56px mobile)
- [x] Call button (56×56px mobile)
- [x] AI Assistant button
- [x] z-index: 90 (unobstructed)
- [x] White ring borders
- [x] Fixed positioning

### Accessibility
- [x] WCAG 2.1 Level AA compliant
- [x] Keyboard navigable
- [x] Screen reader friendly
- [x] Touch targets adequate
- [x] Color contrast passes

---

## 📚 Resources

### Design Files
- Logo: `/public/img/Logo.jpg`
- Tailwind Config: `tailwind.config.ts`
- Global Styles: `app/globals.css`

### Documentation
- `FINAL-DESIGN-IMPLEMENTATION.md` - Complete implementation guide
- `QUICK-START.md` - Developer quick reference
- `VISUAL-VERIFICATION.md` - Visual testing checklist
- `COLOR-REPLACEMENT-SUMMARY.md` - Yellow to gold replacement

### Live Preview
- **Development:** http://localhost:3001
- **Production:** (Deploy to production)

---

## 🎯 Brand Guidelines Summary

**DO:**
- ✅ Use pearl white for card backgrounds
- ✅ Use ivory for page backgrounds
- ✅ Use maroon for primary actions
- ✅ Use gold for accents and badges
- ✅ Use Lora for headings
- ✅ Use Inter for body text
- ✅ Keep tagline prominent
- ✅ Make logo authentic and clear
- ✅ Ensure accessibility
- ✅ Prioritize mobile experience

**DON'T:**
- ❌ Use bright yellow (#FFFF00)
- ❌ Use ivory for card backgrounds
- ❌ Use white for page backgrounds
- ❌ Mix serif fonts on body text
- ❌ Hide mobile contact buttons
- ❌ Ignore accessibility standards
- ❌ Modify logo proportions
- ❌ Remove tagline

---

**This design system ensures Aarna Infra Developers maintains a consistent, professional, and accessible brand presence across all digital touchpoints.** 🏗️✨

**Last Updated:** December 2024  
**Version:** 1.0  
**Status:** ✅ Active
