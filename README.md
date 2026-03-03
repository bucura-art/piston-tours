
PISTON TOURS & SAFAIRS Website

//1 PROJECT OVERVIEW
===============================================================================================


This project is a website for a safari and tours company based in Rwanda, offering travel experiences in Rwanda and neighboring countries (Uganda, Burundi).


The website focuses on:

- Trust
- Clear information
- Lead generation (trip requests)
- No user accounts
- No online payments

The goal is to collect serious trip enquiries and convert them offline via direct communication like WhatsApp or email


### PAGES STRUCTURE & PURPOSE

## 1. Home

Purpose: First impression + quick conversion

Description: The Home page introduces the company, highlights Rwanda as a premier safari destination, and guides users toward planning a trip.

Key Sections:

- Hero section
- Featured packages 
- Why choose us (trust, safety, local guides)
- Call-to-action: 'Plan Your Trip'

User Action:

👉Navigate to Plan a Trip / Book


## 2. About Us

Purpose: Build trust and credibility

Description: This page explains who the company is, what it stands for, and how to get in touch.

Key Sections:

- Company background and mission
- Local presence and expertise
- Commitment to responsible tourism
- Contact information (phone, email, WhatsApp, location)

User Action:

👉Contact the company or proceed to planning a trip

## 3. Plan a Trip / Book

Purpose: Capture customized trip requests (core MVP feature)

Description: This page allows users to request a custom safari experience without creating an account or paying online.

Key Sections:

Short explanation of the booking process:
1. Submit trip request
2. Company confirms availability & pricing
3. Payment arranged offline

Trip request form (customizable):
1. Name & contact info
2. Country of interest
3. Travel dates
4. Group size
5. Interests (wildlife, culture, community, etc.)
6. Additional notes

Important Note:

This is a booking request, not instant confirmation.

User Action:

👉Submit trip enquiry


## 4. Packages

Purpose: Let users explore available experiences

Description: This page lists safari and tour packages offered by the company.

Features:

Package cards with:
1. Title
2. Short description
3. Duration
4. Destination(s)

Filters:
1. Country (Rwanda, Uganda, Burundi)
2. Experience type (Wildlife, Cultural, Community-based, Nature / hiking)

Clear call-to-action on each package: 'Plan This Trip'

User Action:

👉Select a package and proceed to trip planning

## 5. Travel Info + FAQ

Purpose: Reduce uncertainty and support decision-making

Description: This page provides essential travel guidance and answers common questions.

Content:

- Travel requirements (visa, documents)
- Best time to visit
- Safety and health information
- What to pack
- Payment methods
- Frequently Asked Questions

User Action:

👉Gain confidence and proceed to booking

## 6. Terms & Conditions

Purpose: Legal clarity and protection

Description: Outlines the rules and policies governing bookings and services.

Content:

- Booking and cancellation policies
- Payment terms
- Liability disclaimers
- Privacy and data usage (especially form submissions)

User Action:

👉Read and accept implicitly when submitting a booking request


## Folder Structure (Static Next.js)

piston/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx                // Home
│  ├─ not-found.tsx
│  ├─ globals.css
│
│  ├─ about/
│  │  └─ page.tsx             // About Us
│
│  ├─ packages/
│  │  ├─ page.tsx             // All Packages / Tours
│  │  └─ [slug]/
│  │     └─ page.tsx          // Single Package (static data)
│
│  ├─ services/
│  │  └─ page.tsx             // Safari-focused tours
│
│  ├─ car-rental/
│  │  └─ page.tsx             // Car rental services
│
│  ├─ gallery/
│  │  └─ page.tsx             // Image gallery
│
│  ├─ faq/
│  │  └─ page.tsx             // FAQs
│
│  ├─ contact/
│  │  └─ page.tsx             // Contact page
│
│  ├─ terms/
│  │  └─ page.tsx             // Terms & Conditions (hard coded as agreed)
│
│  └─ privacy/
│     └─ page.tsx             // Privacy Policy
│
├─ components/
│  ├─ layout/
│  │  ├─ Navbar.tsx
│  │  ├─ Footer.tsx
│  │  └─ PromoBanner.tsx      // Announcement / holiday message (static toggle)
│  │
│  ├─ home/
│  │  ├─ Hero.tsx
│  │  ├─ FeaturedPackages.tsx
│  │  ├─ WhyChooseUs.tsx
│  │  └─ Testimonials.tsx
│  │
│  ├─ packages/
│  │  ├─ PackageCard.tsx
│  │  ├─ PackageSteps.tsx     // Daily activities flow (scroll-based)
│  │  └─ PriceIncludes.tsx
│  │
│  ├─ ui/
│  │  ├─ Button.tsx
│  │  ├─ SectionTitle.tsx
│  │  └─ Badge.tsx
│
├─ data/
│  ├─ packages.ts             // ALL tours & safari data (static)
│  ├─ testimonials.ts
│  ├─ gallery.ts
│  └─ siteConfig.ts           // company info, socials, banner text
│
├─ public/
│  ├─ images/
│  │  ├─ hero/
│  │  ├─ packages/
│  │  └─ gallery/
│  └─ favicon.ico
│
├─ lib/
│  └─ utils.ts
│
├─ next.config.js
├─ package.json
├─ tsconfig.json
└─ README.md

---

##  Key Decisions

* **No backend** → all dynamic behavior is driven by:

  * `data/*.ts`
  * conditional rendering (if empty → hide section)
* **Promo banner** = static announcement
  You just edit text in `siteConfig.ts`, not a dashboard
* **Packages `[slug]` pages**
  Still SEO-friendly, still scalable later
* **Daily activity flow**
  Done via components + scroll animation (no CMS needed)
* **Easy future upgrade**
  You can swap `data/` with Supabase later without touching UI

---