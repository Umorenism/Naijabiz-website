# Niajabiz — Landing Page

Pre-launch waitlist site for Niajabiz, available across Nigerian states.
React + Vite + JSX (no TypeScript), Tailwind CSS v4, React Router. Mobile-first and PWA-ready.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Collecting sign-ups

Both forms (customer waitlist and provider registration) call `submitLead()` in `src/lib/leads.jsx`.

- Copy `.env.example` to `.env` and set `VITE_WAITLIST_ENDPOINT` to any URL that accepts a JSON `POST`
  (Formspree, a Google Apps Script web app writing to Google Sheets, or your own API).
- Every lead has `type` (`customer` | `provider`), `name`, `phone`, `need`/`skill`, `area`, `createdAt`.
- Without an endpoint, sign-ups are only saved in the visitor's browser (localStorage) — set the endpoint before going live.

## Editing content

All text lists live in `src/data.jsx`: nav links, areas, categories, steps, featured providers, skills and FAQs.
Featured providers are sample listings — add real photos via each provider's `photo` field.

## Structure

```
src/
  main.jsx, App.jsx           router + service-worker registration
  data.jsx                    page content
  lib/leads.jsx               form submission + phone validation
  components/                 Header, Hero, Categories, HowItWorks, Trust,
                              FeaturedProviders, ForProviders, Waitlist, FAQ, Footer, Logo, Icons
  pages/                      Home, ThankYou (/thank-you), NotFound
public/                       manifest.webmanifest, sw.js, app icons
```

## Deploying

Any static host works (Vercel, Netlify, Cloudflare Pages). Because it uses client-side routing,
add an SPA fallback so `/thank-you` serves `index.html`
(Netlify: `public/_redirects` with `/* /index.html 200`; Vercel does this automatically for Vite).
