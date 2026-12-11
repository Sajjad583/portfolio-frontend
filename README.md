# portfolio-frontend

Portfolio of Sajjad Ahmad (WordPress & Laravel developer), built with Next.js (App Router), React and TypeScript.

## Scripts

```bash
npm install      # install dependencies
npm run dev      # development server on http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Structure

```
public/                 static files: images, logos, certificates, résumé PDF, favicons
src/
  app/                  routes (App Router)
    layout.tsx          root layout: fonts, header, menu, footer, client runtime
    page.tsx            home
    (pages)/            inner pages sharing pages.css: work, services, about,
                        certifications, contact, resume
  components/
    layout/             SiteHeader, SiteMenu, SiteFooter, ContactCta, Loader, ScrollBar
    runtime/            shared client behaviour (Lenis + GSAP, menu, reveals, clocks, map)
    ui/                 shared primitives (Icon, PageHero)
    home/ work/ services/ about/ certifications/ contact/ resume/
                        page sections, each driven by data + props
  data/                 typed content (projects, experience, certifications, résumé, ...)
  lib/                  fonts and helpers
  styles/               site.css (global), pages.css (inner pages), resume.css (résumé)
```

Icons: `lucide-react` for line icons and `react-icons` for brand logos.
Animation: `gsap` (with ScrollTrigger) and `lenis` for smooth scrolling. Map: `leaflet`.
