# 6B Tech - Agency Website

A modern, interactive landing website for **6B Tech** (*Innovative Tech Solutions for a Digital World*), built with React, TypeScript, Tailwind CSS, and GSAP ScrollTrigger.

---

## Screenshots

![Hero section](docs/screenshots/hero.png)

![About section](docs/screenshots/about.png)

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS + `Plus Jakarta Sans`
- **Motion & Graphics:** GSAP (`ScrollTrigger`) + HTML5 Canvas Particle Flow Field
- **Contact Form:** Formspree

---

## Key Features & Sections

- **Floating Pill Navigation (`Header.tsx`):** Centered glassmorphic navigation bar with responsive mobile menu and direct call action (`01909-206643`).
- **Interactive Multi-Slide Hero (`Hero.tsx`):** Auto-cycling slides with masked GSAP `expo.out` headline reveals, seamless full-scene crossfades, mouse-reactive depth parallax, and an HTML5 Canvas `#04A6E7` flowing particle field.
- **Pinned Capability Showcase (`Services.tsx`):** Desktop-pinned left overview (`ScrollTrigger`) paired with an interactive 8-service capability list covering Web & Mobile Development, Networking, Hosting, Video Editing, SEO, SMM, and Presentation Design.
- **Editorial About (`About.tsx`):** Asymmetric manifesto layout featuring GSAP scroll-scrubbed word-by-word opacity illumination and clip-path image reveal.
- **Stacking Recent Work (`Portfolio.tsx`):** Sticky project screens that layer on scroll while receding previous cards scale and dim, paired with scroll-scrubbed text reveals.
- **Horizontal Client Marquee (`Testimonials.tsx`):** Continuous GSAP horizontal scrolling testimonial track that pauses on hover.
- **Contact & Footer (`Contact.tsx`, `Footer.tsx`, `FloatingCallButton.tsx`):** Staggered scroll-animated contact form integrated with Formspree, direct email (`contact@6btech.com`), social links, and a mobile floating call button.

---

## Project Structure

```text
â”œâ”€â”€ index.html                 # Document root, Tailwind CDN, and font configuration
â”œâ”€â”€ package.json               # Dependencies and npm scripts
â”œâ”€â”€ vite.config.ts             # Vite + React plugin configuration
â”œâ”€â”€ tsconfig.json              # TypeScript compiler options
â””â”€â”€ src/
    â”œâ”€â”€ App.tsx                # Main layout and global GSAP ScrollTrigger setup
    â”œâ”€â”€ index.tsx              # React DOM entry point
    â””â”€â”€ components/
        â”œâ”€â”€ Header.tsx         # Floating pill navbar & mobile menu
        â”œâ”€â”€ Hero.tsx           # Multi-slide hero, GSAP reveals & particle canvas
        â”œâ”€â”€ Services.tsx       # Pinned header & interactive services list
        â”œâ”€â”€ About.tsx          # Word-by-word scroll illumination & split layout
        â”œâ”€â”€ Portfolio.tsx      # Sticky stacking project showcase
        â”œâ”€â”€ Testimonials.tsx   # Horizontal scrolling client reviews
        â”œâ”€â”€ Contact.tsx        # Staggered contact form (Formspree)
        â”œâ”€â”€ Footer.tsx         # Copyright & social links
        â”œâ”€â”€ FloatingCallButton.tsx # Mobile call CTA
        â””â”€â”€ icons.tsx          # Inline SVG icon components
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Contact

- **Email:** [contact@6btech.com](mailto:contact@6btech.com)
- **Phone:** `01909-206643`




































































