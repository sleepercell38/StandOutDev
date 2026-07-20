# StandoutDev — Company Website

> We Build • You Stand Out

A modern, animated, dark/light themed website for **StandoutDev** software studio, built with **Next.js (JSX)**.

## Folder Structure

```
/app
├── app/                # Next.js routes (pages)
│   ├── layout.js       # Root layout (theme provider + nav + footer)
│   ├── page.js         # Home route
│   ├── services/page.js
│   ├── work/page.js
│   ├── about/page.js
│   ├── contact/page.js
│   └── globals.css
├── screens/            # Full page screens (compositions of components)
│   ├── HomeScreen.jsx
│   ├── ServicesScreen.jsx
│   ├── WorkScreen.jsx
│   ├── AboutScreen.jsx
│   └── ContactScreen.jsx
├── components/         # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Logo.jsx
│   ├── ThemeProvider.jsx
│   ├── ThemeToggle.jsx
│   ├── SectionHeading.jsx
│   └── AnimatedBackground.jsx
└── public/             # Static assets (logo)
```

## Features
- 5 fully designed pages (Home / Services / Work / About / Contact)
- Dark + Light theme toggle (persisted via `next-themes`)
- Framer-motion animations throughout (hero parallax, marquee, hover, scroll reveals)
- Fully responsive
- Lucide icons
- Tailwind + shadcn-friendly design system
- No database, no environment variables required

## Run locally
```bash
yarn install
yarn dev
```
Open http://localhost:3000

## Download source
Available at `/api/download` — returns the full source as a ZIP.
