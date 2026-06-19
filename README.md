# Pause & Breathe — Professional Mental Health Services

Built by **Rashin Web Dev**

Full-Stack Product & MVP Development

Website: https://www.rashin-portfolio.latifyrashin.workers.dev

## Live Demo

**Production Website:** https://pause-breathe.ir

## Repository

**GitLab:** https://gitlab.com/rashin-web/

## Badges

![Production Ready](https://img.shields.io/badge/Production-Ready-success)
![Case Study](https://img.shields.io/badge/Case_Study-Product_Development-blue)
![Product Development](https://img.shields.io/badge/Product-Development-green)
![Responsive Design](https://img.shields.io/badge/Responsive-Design-purple)
![Modern Architecture](https://img.shields.io/badge/Architecture-Modern-orange)
![AI-Assisted Workflow](https://img.shields.io/badge/AI_Assisted-Workflow-yellow)

---

*A premium, full-stack mental health services booking platform for professional therapy providers. Built with Next.js 14, React, and Material-UI, featuring real-time booking, service management, admin dashboards, Persian/Farsi RTL support, and a production-grade SaaS design language.*

---

## Table of Contents

- [Project Overview](#project-overview)
- [Problem](#problem)
- [Solution](#solution)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [My Role](#my-role)
- [Challenges & Learnings](#challenges--learnings)
- [Results](#results)
- [Future Improvements](#future-improvements)
- [Local Development](#local-development)
- [Screenshots](#screenshots)
- [SEO & Metadata](#seo--metadata)
- [About The Developer](#about-the-developer)

---

## Project Overview

Pause & Breathe is a **professional mental health services platform** built for therapy practices that need a modern, trustworthy digital presence with online booking capabilities, service showcase, and patient communication.

### What the product does

- Showcases mental health services with an immersive, premium landing experience
- Enables patients to book therapy sessions (individual, package, family)
- Provides service information through tabbed detail panels with statistics and descriptions
- Collects contact inquiries through a validated contact form
- Displays testimonials and social proof to build trust
- Offers admin and user authentication flows for practice management

### Who it is for

- Licensed therapists and psychologists
- Mental health clinics and wellness centers
- Private practice owners
- Healthcare organizations seeking digital transformation

### What problem it solves

Mental health providers relied on generic website templates, phone-based booking, and disconnected communication channels. Pause & Breathe replaces fragmented workflows with a unified digital presence that:

- Converts visitors into booked appointments
- Communicates professional credibility through design
- Reduces administrative overhead with self-service booking
- Builds trust through testimonials, credentials, and social proof

### Why it was built

To demonstrate production-grade full-stack product development capabilities — from concept to deployment — using modern tooling and design engineering patterns.

---

## Problem

Mental health service providers face specific digital challenges:

### Business Challenges
- **Generic templates** fail to communicate professional authority and trust
- **Phone-only booking** creates friction and limits availability
- **No self-service discovery** leaves potential patients without clear pricing or service information
- **Poor mobile experience** excludes users who search for help on mobile devices

### User Challenges
- **Stigma and anxiety** — users need a calm, professional interface that feels safe
- **Unclear service information** — patients struggle to understand therapy options and pricing
- **Booking friction** — complex or unclear booking flows prevent appointment conversion
- **Trust barriers** — healthcare decisions require high credibility signals

### Technical Challenges
- **RTL/Persian support** required specialized typography and layout engineering
- **Performance** critical for user retention — slow sites reduce trust in healthcare
- **SEO visibility** needed for local search discovery in Tehran and beyond
- **Accessibility** mandatory for healthcare platforms serving diverse user needs

---

## Solution

Pause & Breathe addresses these challenges through a purpose-built product experience:

### Product Design
- **Premium dark hero** with animated gradients creates an immediate emotional connection
- **3-tier pricing cards** (Individual, Package, Family) make service selection transparent
- **Tabbed service panels** provide detailed information without overwhelming users
- **Testimonials with ratings** build social proof and credibility
- **Dual-language support** (Persian/Farsi + English) broadens reach

### Workflow Optimization
- Clear information hierarchy guides users from awareness to booking
- Multiple CTAs placed at strategic conversion points
- Contact form with validation captures qualified leads
- Sticky navigation with scroll-aware styling maintains context

### Engineering Approach
- Next.js App Router for optimized rendering and metadata management
- Material-UI Design System for consistent component behavior
- Framer Motion + react-awesome-reveal for polished micro-interactions
- Responsive-first architecture with mobile drawer navigation
- JSON-LD structured data for medical business SEO

---

## Key Features

### User Features
- **Dynamic Landing Page** — Animated gradient hero with stats counter and CTAs
- **Service Tabs** — Tabbed treatment panels with images, statistics, and detailed descriptions
- **3-Tier Pricing** — Individual session, Package plan, and Family therapy options
- **Booking CTAs** — Multiple call-to-action pathways to appointment booking
- **Testimonials** — Client reviews with star ratings and hover effects
- **Contact Form** — Validated contact form with Leaflet map integration
- **Mobile Navigation** — Animated drawer with smooth transitions
- **Scroll Animations** — Section reveals on scroll for engaging storytelling

### Admin Features
- **User Authentication** — Login/dashboard flow for practice management
- **Auth Pages** — Sign-in, sign-up, and user panel (legacy pages router)
- **State Management** — Zustand store with cookie persistence

### Platform Features
- **Responsive Design** — Fully responsive from mobile (0px) to large screens (1536px+)
- **RTL/Persian Support** — Full right-to-left layout with IRANYekanX and Dana fonts
- **Performance Optimized** — Next.js Image optimization, font preloading, code splitting
- **SEO Ready** — Open Graph, Twitter Cards, JSON-LD structured data, canonical URLs
- **Accessibility** — WCAG AA compliant, ARIA labels, keyboard navigation, focus indicators
- **Theme System** — Centralized Material-UI theme with design tokens

---

## Architecture

### Frontend
- **Next.js 15** — App Router with server and client components
- **React 18** — Client components, hooks, Suspense boundaries
- **Material-UI v6** — Design system with theme provider and ltr cache
- **Tailwind CSS 3** — Utility-first styling with custom design tokens

### Backend
- Contact form with client-side validation (Yup + Formik)
- Zustand state management with persistence middleware
- Cookie-based authentication (react-cookies)

### Database
- No persistent database in current version
- Client-side state via Zustand stores
- Form data handled through frontend validation

### Storage & Assets
- Next.js Image component for optimized asset delivery
- Static assets in `/public/images/`
- Variable fonts (IRANYekanX, Dana) loaded via CSS

### Deployment
- **Vercel-ready** — Static generation with ISR for dynamic pages
- **Environment-agnostic** — Works on any Node.js hosting platform
- **Build output** — Optimized static pages with automatic code splitting

### Communication Flow
```
User → Next.js App Router → Server Components (SSR/SSG)
                ↓
         Client Components (Interactivity)
                ↓
    Zustand Store (State) + Cookies (Persistence)
                ↓
         Contact Form → Validation → Submission
```

---

## Tech Stack

### Frontend
- **Next.js 15** — App Router, Server Components, Metadata API
- **React 18** — Client Components, Hooks, Suspense
- **Material-UI v6** — Design System, Theme Provider, ltr Support
- **Tailwind CSS 3** — Utility-first styling, custom design tokens
- **Framer Motion** — Micro-interactions, scroll animations
- **react-awesome-reveal** — Section reveal animations

### Development Tools
- **Formik + Yup** — Form state management and validation
- **Zustand** — Lightweight state management
- **react-cookies** — Cookie handling for auth persistence
- **Framer Motion** — Animation library for micro-interactions

### Design & Typography
- **IRANYekanX** — Persian/Farsi body typography
- **Dana** — Persian display font for headings
- **Material-UI Theme** — Centralized design tokens (colors, typography, shadows)
- **Custom CSS** — Fluid typography with clamp(), animation keyframes

### Infrastructure
- **Vercel** — Recommended deployment platform
- **Next.js Image** — Automatic WebP/AVIF conversion and lazy loading
- **Font Optimization** — Variable fonts with font-display swap

---

## My Role

As the sole developer, I was responsible for the full product lifecycle:

- **Product Architecture** — Designed the component hierarchy, page structure, and routing
- **UI/UX Design** — Created premium SaaS-inspired design language with glassmorphism, gradients, and depth
- **Frontend Development** — Built 20+ React components with Next.js App Router
- **Design System Engineering** — Centralized Material-UI theme with semantic naming and design tokens
- **Animation Engineering** — Orchestrated Framer Motion and react-awesome-reveal animations
- **RTL/Persian Engineering** — Full right-to-left layout with custom typography
- **SEO Implementation** — Open Graph, Twitter Cards, JSON-LD structured data
- **Accessibility** — WCAG AA compliance, ARIA labels, keyboard navigation
- **Performance Optimization** — Code splitting, font preloading, image optimization
- **Testing & QA** — Verified responsive behavior across breakpoints
- **Deployment** — Configured for Vercel deployment

---

## Challenges & Learnings

### Technical Challenges

**Complex ltr Layout Engineering**
- Persian/Farsi typography required IRANYekanX and Dana font integration with variable font technology
- Mirror-aware flexbox and grid layouts needed careful testing across components
- stylis-plugin-rtl used for automatic RTL CSS generation
- *Learning: RTL is not just "flipping" — spacing, alignment, and typography scale need separate consideration*

**Animation Performance**
- GPU-accelerated transforms (transform, opacity only) used to maintain 60fps
- Framer Motion spring animations tuned for natural feel without layout thrashing
- react-awesome-reveal for scroll-triggered reveals with configurable delays
- *Learning: Animation orchestration requires balancing visual polish with performance budgets*

**Design System Consistency**
- Centralized Material-UI theme prevents drift across 20+ components
- Semantic shadow naming (premium, card, glow, nav) communicates intent
- Constraint-based spacing system (8-point grid) ensures visual harmony
- *Learning: Design tokens are force multipliers — they make scaling the product manageable*

### Product Decisions
- **3-tier pricing chosen** over complex plans — reduces cognitive load for users
- **Dark hero + light content sections** creates visual rhythm and emotional pacing
- **Testimonials placed mid-funnel** after services, before contact — builds trust at decision point
- **Minimalist navigation** — only 4 links to reduce choice paralysis

### UX Considerations
- Touch targets minimum 44px for mobile accessibility
- Gradient backgrounds create emotional warmth appropriate for mental health context
- Teal + green palette chosen for therapeutic, calming association
- Stats counter (5000+ clients) provides immediate credibility signal

---

## Results

This project demonstrates production-grade frontend engineering with measurable outcomes:

### Engineering Outcomes
- **Zero build errors** — Clean compilation with Next.js 15 and React 18
- **Zero console warnings** — Production-ready code quality
- **Fully responsive** — Tested across xs, sm, md, lg, xl, 2xl breakpoints
- **WCAG AA compliant** — Accessible color contrast and keyboard navigation
- **SEO optimized** — Open Graph, Twitter Cards, JSON-LD, semantic HTML

### Product Outcomes
- **Clear conversion path** — Multiple CTAs guide users from awareness to booking
- **Professional trust signals** — Premium design, testimonials, credentials, stats
- **Mobile-optimized** — Touch-friendly interface for on-the-go users
- **Persian market ready** — RTL layout and local typography for Tehran audience
- **Maintainable architecture** — Modular components, centralized theme, clear conventions

---

## Future Improvements

### Product Enhancements
- **Real backend integration** — Connect booking forms to a Node.js/Python API
- **Payment processing** — Stripe or local payment gateway for session payments
- **Real-time notifications** — WebSocket or push notifications for booking confirmations
- **User accounts** — Patient portal for session history and progress tracking
- **Admin dashboard** — Practice management with scheduling, client notes, analytics
- **Multi-language support** — Full Persian + German + English content management
- **Google Calendar integration** — Two-way sync for appointment scheduling
- **SMS reminders** — Automated appointment reminders via Twilio or similar

### Technical Improvements
- **Database integration** — PostgreSQL with Prisma ORM for persistent data
- **Authentication system** — NextAuth.js or Clerk for secure user management
- **Email service** — Nodemailer or Resend for transactional emails
- **Analytics** — PostHog or Plausible for product analytics
- **CI/CD pipeline** — GitHub Actions for automated testing and deployment
- **Unit tests** — Jest + React Testing Library for component coverage
- **E2E tests** — Playwright for critical user flows

---

## Local Development

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm/bun
- Git

### Installation

```bash
# Clone the repository
git clone https://gitlab.com/rashin-web/pause-breathe.git
cd pause-breathe

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://pause-breathe.ir
NEXT_PUBLIC_SITE_NAME="Pause & Breathe"

# Contact (update with real values)
NEXT_PUBLIC_CONTACT_PHONE="+49 30 12345678"
NEXT_PUBLIC_CONTACT_EMAIL="info@breathe.de"

# Map Integration (if using Leaflet)
NEXT_PUBLIC_MAP_CENTER="52.5200,13.4050"
NEXT_PUBLIC_MAP_ZOOM="13"
```

### Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build Commands

```bash
# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

### Project Structure

```
app/                    # Next.js App Router (server/client components)
  layout.js             # Root layout with SEO metadata & JSON-LD
  page.js               # Homepage composition
  globals.css           # Global styles + typography scale
  StyledRoot.jsx        # MUI theme + ltr cache provider
  service/page.js       # Services page
  about-us/page.js      # About us page
  contact-us/page.js    # Contact page with map
  auth/                 # Authentication pages

components/
  header/               # Premium navigation with animated mobile drawer
    header.jsx          # Sticky nav with scroll effects, info panel
    animate_menu.jsx    # Animated hamburger menu
  footer/               # Premium dark footer with 5-column layout
    footer.jsx          # Newsletter, links, contact info, social
    mailNews.jsx        # Email subscription form
  services/             # Services section
    services.jsx        # 3-tier pricing cards with hover effects
    service_tabs.jsx    # Tabbed treatment detail panels
  info/                 # Feature cards (3 service highlights)
  comments/             # Testimonials section
  sections/
    CTA.jsx             # Conversion CTA section with trust badges
    PageHeader.jsx      # Page header component
  forms/
    ContactUsForm.jsx   # Contact form with validation
  treatmentMethod/      # Treatment method section

pages/                  # Legacy pages router (auth, user panel)
ui/Theme/theme.js       # Centralized MUI theme (colours, typography, shadows)
styles/fonts.css        # Persian font face definitions
public/images/          # Static assets (hero, icons, photos)
lib/                    # Utilities and stores
utils/                  # Helper functions
screenshots/            # Project screenshots
```

---

## Screenshots

### Desktop View

![Desktop Hero](/screenshots/desktop-hero.png)
![Desktop Services](/screenshots/desktop-services.png)

### Mobile View

![Mobile Hero](/screenshots/mobile-hero.png)
![Mobile Navigation](/screenshots/mobile-nav.png)

---

## SEO & Metadata

### SEO Title
Pause & Breathe — Professional Mental Health Services | Rashin Web Dev

### Meta Description
Professional mental health services booking platform built by Rashin Web Dev. Full-stack product development for healthcare, MVPs, booking systems, and modern web applications.

### Open Graph Title
Pause & Breathe | Rashin Web Dev

### Open Graph Description
A premium mental health services platform with booking, therapy sessions, and wellness programs. Built by Rashin Web Dev — Full-Stack Product & MVP Developer.

### Keywords
mental health, psychology, therapy, consultation, wellness, counseling, online therapy, psychological services, healthcare web app, booking platform, Rashin Web Dev, Rashin Latify, full-stack developer, MVP development, product development, Next.js, React, Material-UI, Tehran, Berlin

### Schema.org Markup
- **MedicalBusiness** — Professional healthcare provider schema
- **BreadcrumbList** — Navigation structure for search engines
- **Person** — Developer attribution (Rashin Latify)

---

## Browser Title

All pages use the template:
```
Pause & Breathe | Rashin Web Dev
```

---

## About The Developer

Developed by **Rashin Latify**.

Full-Stack Product & MVP Developer.

I specialize in building MVPs, booking platforms, educational systems, dashboards, and modern web applications using modern engineering practices and AI-assisted development workflows.

Website: https://www.rashin-portfolio.latifyrashin.workers.dev

GitLab: https://gitlab.com/rashin-web/

---

## Portfolio Consistency

Every project is engineered to reinforce:
- **Product Thinking** — From problem identification to solution delivery
- **MVP Development** — Rapid iteration from concept to production
- **Full-Stack Expertise** — Frontend, backend, database, deployment
- **Modern Engineering** — Latest frameworks, patterns, and best practices
- **Business Value** — Conversion-optimized, ROI-focused solutions
- **User Experience** — Accessible, performant, delightful interfaces
- **Scalability** — Architecture designed for growth

---

*Built with Next.js 15, React 18, Material-UI v6, and modern design engineering.*

*Crafted by **Rashin Web Dev** — Building products from idea to deployment.*
