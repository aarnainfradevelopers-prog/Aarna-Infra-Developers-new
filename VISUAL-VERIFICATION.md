# Aarna Infra Developers - Visual Verification Checklist

## 🎨 Design Verification Guide

Use this checklist to visually verify all design requirements have been implemented correctly.

**Live URL:** http://localhost:3001

---

## ✅ 1. Authentic Aarna Logo

### Navbar Logo (Top-Left)
- [ ] Logo displays clearly without distortion
- [ ] Logo has proper padding inside container
- [ ] Logo size is appropriate (48px mobile, 56px desktop)
- [ ] Logo has rounded corners with subtle shadow
- [ ] "AARNA INFRA" text is bold in Lora font
- [ ] "DEVELOPERS" text is in uppercase maroon color
- [ ] Logo is clickable and links to homepage

**How to Check:**
1. Open http://localhost:3001
2. Look at top-left corner of navbar
3. Logo should be square, centered, with white background
4. Click logo to verify it navigates to homepage

**Expected Appearance:**
```
┌─────────────────────────────────────────────┐
│ [Logo]  AARNA INFRA      Menu Items...  Call│
│          DEVELOPERS                          │
└─────────────────────────────────────────────┘
```

---

## ✅ 2. Pearl White for Cards & Surfaces

### Check These Elements Should Have WHITE (#FFFFFF) Background:

#### Navbar
- [ ] Navbar has white background (not ivory)
- [ ] Navbar has subtle shadow on scroll
- [ ] Dropdown menus have white background
- [ ] Mobile menu drawer has white background

#### Cards
- [ ] Property cards (FeaturedProperties) - white background
- [ ] Location cards (PropertyLocations) - white background
- [ ] Service cards (RealEstateServices) - white background
- [ ] Benefit cards (WhyChooseUs) - white background
- [ ] Testimonial cards - white background
- [ ] Stats cards - white background

#### Other Surfaces
- [ ] Contact form popup - white form area
- [ ] Property type cards in HeroSection - white background
- [ ] Info cards in ContactCTA - white background
- [ ] Trust badge in WhyChooseUs - white background

**How to Check:**
1. Inspect element background colors
2. Should see `bg-white` or `background-color: #FFFFFF`
3. NOT `bg-ivory` on cards

**Visual Test:**
- Cards should appear crisp and bright (white)
- Not cream/ivory colored

---

## ✅ 3. Ivory Background for Pages

### Check These Elements Should Have IVORY (#F9F6EF) Background:

#### Page Backgrounds
- [ ] Body background is ivory (not white)
- [ ] Homepage sections alternate white/ivory
- [ ] Section backgrounds use ivory for subtle contrast

#### Specific Sections with Ivory
- [ ] HeroSection - ivory gradient background
- [ ] PropertyLocations - ivory/white gradient
- [ ] RealEstateServices - ivory/white gradient
- [ ] Various section backgrounds - ivory

**How to Check:**
1. Scroll through homepage
2. Page should have warm, cream-colored background
3. Inspect body tag: should see `background: #F9F6EF`

**Visual Test:**
- Overall page has warm, cream tone
- Not stark white background
- Comfortable, elegant appearance

---

## ✅ 4. Maroon Primary Brand Color

### Check Maroon (#731D30) Usage:

#### Buttons
- [ ] "Schedule a Site Visit" button - maroon background
- [ ] Primary CTA buttons - maroon
- [ ] Call button (floating) - maroon
- [ ] Navbar "Call Now" button - maroon

#### Text & Accents
- [ ] "DEVELOPERS" text in logo - maroon
- [ ] Section tagline badges - maroon text
- [ ] Hover states on cards - maroon border
- [ ] Active navigation items - maroon background
- [ ] Link colors - maroon
- [ ] Quote marks in testimonials - maroon

#### Backgrounds
- [ ] ContactCTA banner - maroon gradient
- [ ] WhyChooseUs bottom banner - maroon gradient
- [ ] ContactPopup header - maroon gradient

**How to Check:**
1. Look for primary action buttons
2. Should be deep maroon color (#731D30)
3. NOT red, NOT burgundy, NOT bright colors

**Visual Test:**
- Maroon is rich, professional wine color
- Consistent across all primary elements

---

## ✅ 5. Gold Accent Color

### Check Gold (#B59054) Usage:

#### Badges
- [ ] "POPULAR" badges on property cards - gold background
- [ ] "MOST POPULAR" tags - gold
- [ ] Corridor highlight badges - gold
- [ ] Service "Popular" badges - gold
- [ ] "BUSINESS ENQUIRY" text in popup - gold

#### Accents
- [ ] Star ratings in testimonials - gold
- [ ] Decorative corner in HeroSection - gold gradient
- [ ] Accent bars on cards - maroon to gold gradient
- [ ] "Schedule Site Visit" button in ContactCTA - gold
- [ ] Border accents on hover - gold
- [ ] Link hover colors - gold

**How to Check:**
1. Look for accent elements, badges
2. Should be warm golden color (#B59054)
3. NOT yellow, NOT orange

**Visual Test:**
- Gold is elegant, muted golden tone
- Used for highlights and accents only
- Never for primary actions (that's maroon)

---

## ✅ 6. Lora Font for Headings

### Check Lora Font Usage:

#### All Headings Should Use Lora (Serif)
- [ ] H1: "Open plots and homes in and around Hyderabad"
- [ ] H2: Section titles (all major headings)
- [ ] H3: Card titles, subsection headings
- [ ] "AARNA INFRA" in navbar
- [ ] All section tagline headings

**How to Check:**
1. Inspect any heading element
2. Font family should show 'Lora'
3. Font should have serif appearance (decorative)

**Visual Test:**
- Headings have elegant, traditional serif style
- NOT sans-serif (plain)
- Gives professional, established brand feel

---

## ✅ 7. Inter Font for Body Text

### Check Inter Font Usage:

#### All Body Text Should Use Inter (Sans-Serif)
- [ ] Paragraph text
- [ ] Button labels
- [ ] Navigation menu items
- [ ] Form labels and inputs
- [ ] Descriptions
- [ ] Small text

**How to Check:**
1. Inspect any paragraph or body text
2. Font family should show 'Inter'
3. Font should be clean, modern sans-serif

**Visual Test:**
- Body text is clean and highly readable
- Modern, friendly appearance
- Good spacing and line height

---

## ✅ 8. Tagline Prominence

### "Building Dreams. Delivering Excellence."

#### Check Tagline Display:
- [ ] Appears at top of HeroSection
- [ ] Inside animated badge with pulse effect
- [ ] Pearl white background on badge
- [ ] Maroon text color
- [ ] Uppercase, bold, tracked lettering
- [ ] Small red dot with pulse animation
- [ ] Easy to read on all devices

**How to Check:**
1. Load homepage
2. Look at top of hero section (first thing on page)
3. Should see white pill-shaped badge with tagline
4. Pulsing red dot on left side

**Visual Test:**
```
● BUILDING DREAMS. DELIVERING EXCELLENCE.
  ↑ pulsing dot
```

---

## ✅ 9. Accessible Navigation

### Desktop Navigation
- [ ] All menu items visible without scrolling
- [ ] Clear hover states (ivory background)
- [ ] Active page indicator (ivory background + maroon text)
- [ ] Dropdown arrows visible
- [ ] Keyboard tab navigation works
- [ ] Focus indicators visible (outline)
- [ ] Escape key closes dropdowns

**How to Test:**
1. Hover over menu items - should highlight
2. Press Tab repeatedly - focus moves through items
3. Press Enter on focused item - navigates
4. Press Escape - closes any open dropdown

### Mobile Navigation
- [ ] Hamburger icon visible and styled
- [ ] Tapping opens full menu drawer
- [ ] Menu slides in smoothly
- [ ] Backdrop dims background
- [ ] All menu items visible in drawer
- [ ] Expandable submenus work
- [ ] Close button (X) works
- [ ] Tapping backdrop closes menu

**How to Test (Mobile/DevTools):**
1. Open Chrome DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select mobile device
4. Tap hamburger menu
5. Verify menu opens and all items are tappable

---

## ✅ 10. Clear "Schedule Site Visit" CTA

### Primary CTA Button Locations:

#### HeroSection (Most Prominent)
- [ ] Large maroon button
- [ ] "Schedule a Site Visit" text
- [ ] Arrow icon on right
- [ ] Shadow and hover lift effect
- [ ] Located in hero, above-the-fold

#### Secondary CTAs
- [ ] WhyChooseUs section - "Schedule Site Visit"
- [ ] ContactCTA section - gold "Schedule Site Visit" button
- [ ] PropertyLocations - "Schedule Expert Consultation"

**How to Check:**
1. Load homepage
2. First CTA button should be immediately visible
3. Should say "Schedule a Site Visit" or similar
4. Should be maroon color (primary)
5. Should be larger than other buttons

**Visual Test:**
- One clear primary action above the fold
- Stands out from other buttons
- Obvious what action to take

---

## ✅ 11. Mobile Call & WhatsApp Buttons

### Floating Contact Buttons

#### Left Side - WhatsApp & Call
- [ ] Fixed to bottom-left corner
- [ ] Two stacked circular buttons
- [ ] WhatsApp button (green) on top
- [ ] Call button (maroon) below
- [ ] White ring border around both
- [ ] Mobile: 56×56px (larger)
- [ ] Desktop: 48×48px
- [ ] 12px gap between buttons
- [ ] Hover: scales to 110%
- [ ] Active: scales to 95% (touch feedback)
- [ ] z-index: 90 (above content, below popup)

#### Right Side - AI Assistant
- [ ] Fixed to bottom-right corner
- [ ] Circular button
- [ ] Mint green background (#C8F4DD)
- [ ] Sparkle icon (Gemini-style)
- [ ] White ring border
- [ ] Same size responsiveness as left buttons
- [ ] Hover: scales to 110%
- [ ] z-index: 90

**How to Check Desktop:**
1. Load any page
2. Look at bottom corners
3. Left: WhatsApp (green) + Call (maroon)
4. Right: AI Assistant (mint green)
5. Hover over buttons - should scale up
6. Click buttons - should function

**How to Check Mobile:**
1. Open in mobile view (DevTools)
2. Buttons should be larger (56×56px)
3. Easy to tap with thumb
4. Don't overlap with other content
5. WhatsApp opens chat with pre-filled message
6. Call initiates phone call

**Visual Test:**
```
Mobile Screen View:

┌─────────────────────┐
│                     │
│   Page Content      │
│                     │
│                     │
│                     │
│  [WA]          [AI] │  ← Floating buttons
│  [Call]             │     clearly visible
└─────────────────────┘
```

**Functionality Test:**
- [ ] WhatsApp opens with message: "Hi Aarna Infra Developers, I am interested in your properties."
- [ ] Call button initiates phone call
- [ ] AI button shows "AI Assistant - Coming Soon!" alert
- [ ] Buttons don't interfere with scrolling
- [ ] Buttons stay fixed on scroll
- [ ] Buttons appear above page content
- [ ] Buttons below ContactPopup (z-index hierarchy)

---

## 🔍 Additional Visual Checks

### Color Consistency
- [ ] No bright yellow (#FFFF00) anywhere (should be gold #B59054)
- [ ] No bright red (#FF0000) anywhere (should be maroon #731D30)
- [ ] All whites are pearl (#FFFFFF)
- [ ] All cream backgrounds are ivory (#F9F6EF)
- [ ] Text colors are consistent (gray-900, gray-700)

### Typography Consistency
- [ ] All headings use Lora
- [ ] All body text uses Inter
- [ ] Font sizes are hierarchical (h1 > h2 > h3 > p)
- [ ] Line heights are comfortable (1.7 for body)
- [ ] Letter spacing on uppercase text

### Spacing Consistency
- [ ] Section padding is consistent (py-16 to py-24)
- [ ] Card padding is consistent (p-6 to p-8)
- [ ] Gap between elements (gap-4 to gap-6)
- [ ] Margins are balanced
- [ ] No elements touching screen edges

### Responsive Design
- [ ] Mobile: 320px to 639px - single column
- [ ] Tablet: 640px to 1023px - 2 columns
- [ ] Desktop: 1024px+ - 3-4 columns
- [ ] No horizontal scroll on any breakpoint
- [ ] Text readable without zoom
- [ ] Images scale properly

### Hover & Interaction States
- [ ] Buttons have hover effects (lift, scale, color change)
- [ ] Cards lift on hover (-translate-y-2)
- [ ] Links have hover states
- [ ] Cursor changes to pointer on interactive elements
- [ ] Active states visible on click/tap
- [ ] Smooth transitions (300ms duration)

### Accessibility Visual Check
- [ ] Focus indicators visible (blue outline or custom)
- [ ] Touch targets minimum 44×44px (56×56px for floating)
- [ ] Text contrast passes (dark on light)
- [ ] Buttons look like buttons
- [ ] Links are distinguishable
- [ ] Error states are clear

---

## 📱 Mobile-Specific Checks

### Portrait Mode (Most Important)
- [ ] Navbar collapsed to hamburger menu
- [ ] Hero section readable without scrolling
- [ ] Buttons are thumb-friendly
- [ ] Forms have proper spacing
- [ ] No text cut off
- [ ] Images don't overflow

### Landscape Mode
- [ ] Navbar still accessible
- [ ] Content doesn't feel cramped
- [ ] Floating buttons still accessible
- [ ] No weird spacing issues

### Common Mobile Devices to Test
- [ ] iPhone 12 Pro (390×844)
- [ ] iPhone SE (375×667)
- [ ] Samsung Galaxy S20 (360×800)
- [ ] iPad (768×1024)
- [ ] iPad Pro (1024×1366)

---

## 🎯 Quick Visual Test Procedure

### 5-Minute Visual Audit

1. **Load Homepage**
   - First impression: clean, professional, branded?
   - Logo: authentic and clear?
   - Colors: pearl white cards, ivory background, maroon CTAs?

2. **Check Above Fold (First Screen)**
   - Tagline visible: "Building Dreams. Delivering Excellence."?
   - Primary CTA clear: "Schedule a Site Visit"?
   - Hero image displays properly?

3. **Scroll Through Page**
   - Sections alternate white/ivory backgrounds?
   - Cards have white backgrounds?
   - Text is readable (Lora headings, Inter body)?
   - Gold badges on featured items?

4. **Test Navigation**
   - Desktop: hover menu items, dropdowns work?
   - Mobile: hamburger opens, menu accessible?
   - Keyboard: tab through items, focus visible?

5. **Check Floating Buttons**
   - Left side: WhatsApp (green) and Call (maroon)?
   - Right side: AI Assistant (mint green)?
   - Mobile: buttons larger and easy to tap?
   - Don't overlap content?

6. **Test Interactions**
   - Click WhatsApp: opens chat?
   - Click Call: initiates call?
   - Click primary CTA: goes to contact page?
   - Hover effects work smoothly?

7. **Mobile Test (DevTools)**
   - Switch to mobile view
   - Menu collapses to hamburger?
   - Floating buttons visible and accessible?
   - Text readable without zoom?
   - No horizontal scroll?

---

## ✅ Final Visual Checklist

Print this and check off as you verify:

```
BRANDING
□ Authentic Aarna logo in navbar
□ Pearl white (#FFFFFF) on all cards
□ Ivory (#F9F6EF) on page backgrounds
□ Maroon (#731D30) for primary actions
□ Gold (#B59054) for accents only
□ Lora font on all headings
□ Inter font on all body text
□ Tagline prominently displayed

NAVIGATION
□ Desktop menu fully accessible
□ Mobile menu works smoothly
□ Keyboard navigation functional
□ Clear hover/focus states
□ Active page indicators

CALL-TO-ACTION
□ "Schedule Site Visit" is prominent
□ Primary CTA above the fold
□ Clear hierarchy of buttons
□ All CTAs lead to correct pages

MOBILE EXPERIENCE
□ Floating buttons visible bottom corners
□ WhatsApp button (green, left top)
□ Call button (maroon, left bottom)
□ AI button (mint green, right)
□ Buttons are 56×56px on mobile
□ White ring borders visible
□ No overlap with content
□ Easy thumb access

OVERALL
□ No yellow (#FFFF00) anywhere
□ No bright red (#FF0000) anywhere
□ Colors consistent throughout
□ Typography consistent
□ Spacing balanced
□ No broken images
□ No console errors
□ Smooth animations
□ Fast page load
```

---

## 📸 Screenshots to Take

Document the final design with these screenshots:

1. **Desktop - Full Homepage**
   - Full page capture showing all sections
   
2. **Desktop - Navbar**
   - Close-up of navbar with logo

3. **Desktop - Hero Section**
   - Showing tagline and primary CTA

4. **Desktop - Floating Buttons**
   - Bottom corners showing all floating buttons

5. **Mobile - Homepage**
   - Full mobile view

6. **Mobile - Menu Open**
   - Hamburger menu expanded

7. **Mobile - Floating Buttons**
   - Close-up showing button sizes and positioning

8. **Hover States**
   - Card hover effect
   - Button hover effect
   - Navigation hover effect

---

## 🔧 If Something Looks Wrong

### Logo Issues
- Check: `app/components/Navbar.tsx` line ~230
- Logo should use `object-contain` not `object-cover`
- Size should be h-12 w-12 on mobile, h-14 w-14 on desktop

### Color Issues
- Check: `tailwind.config.ts` - verify color definitions
- Check: `app/globals.css` - verify CSS variables
- Use browser DevTools to inspect actual applied colors

### Font Issues
- Check: Fonts loading in Network tab
- Verify Google Fonts import in `app/globals.css`
- Check component imports for Lora font

### Button Issues
- Check: `app/components/Home/FloatingContact.tsx`
- Verify z-index is 90
- Verify sizes: h-14 w-14 on mobile, h-12 w-12 on desktop
- Check colors: maroon (#731D30), not yellow

### Mobile Issues
- Clear browser cache
- Test in actual device if possible
- Use Chrome DevTools device emulation
- Check responsive Tailwind classes (sm:, md:, lg:)

---

**After completing this checklist, your Aarna Infra Developers website should perfectly match all design requirements!** ✅

**Last Updated:** December 2024  
**Status:** Complete
