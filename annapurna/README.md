# Annapurna Sewa

Marketing site for **Annapurna Sewa**, a Kathmandu-based agency helping Nepali migrant workers renew their work permit (*Shram Swikriti*) and book international flight tickets.

Bilingual (English / Nepali), fully responsive, and built as a real Next.js app rather than a static template — every interactive piece (fee calculator, flight booking, FAQ) is a working component backed by typed data, not a mock.

## Features

- **Shram Swikriti fee calculator** — floating widget and fee table; picks the total renewal fee by age group or birth date from `content/fees.json`.
- **Flight booking flow** — airport autocomplete (keyboard-accessible combobox) over 34 airports, date/passenger/trip-type validation, submits as a pre-filled WhatsApp message (this is a lead-gen funnel, not a live booking engine).
- **Bilingual content** — Nepali (Devanagari) and English content throughout, self-hosted fonts via `next/font`.
- **Accessible by default** — every interactive primitive (modals, tabs, accordions, combobox) is built on [React Aria Components](https://react-spectrum.adobe.com/react-aria/), giving correct focus-trapping, `Escape`-to-close, and ARIA wiring for free.
- **SEO** — full Open Graph/Twitter metadata, JSON-LD (`LocalBusiness`, `FAQPage`, `WebSite`) generated from the same typed data that drives the UI (so the fee schedule can never drift out of sync between the calculator and the structured data), `app/sitemap.ts` / `app/robots.ts`.
- **Respects `prefers-reduced-motion`** everywhere motion is used (scroll-reveal, count-up stats, marquee).

## Stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) (CSS-first `@theme`) |
| Accessible primitives | [react-aria-components](https://react-spectrum.adobe.com/react-aria/) |
| Validation | [Zod](https://zod.dev) |
| Icons | [lucide-react](https://lucide.dev) |
| Testing | [Vitest](https://vitest.dev) |
| Hosting | [Vercel](https://vercel.com) |

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start       # serve the production build
npm run lint         # eslint
npm run typecheck   # tsc --noEmit
npm run test          # vitest
```

## Editing content

Notices, services, FAQ and processing times are JSON files in `content/`. See [content/README.md](content/README.md) (in Nepali). Adding a file to `content/notices/` publishes a notice; a malformed file fails the build.

## Project structure

```
content/               # What the business edits: notices/, services/, faq/, fees.json, processing-time.json
app/
  (ne)/                # Nepali pages: / and /suchana
  en/                  # English pages: /en and /en/suchana
  sitemap.ts, robots.ts
components/
  pages/               # HomePage and NoticesPage, shared by both languages
  layout/              # RootShell, Header (language switch), WhatsApp button, background
  notice/, hero/, services/, stats/, team/, faq/, policy/, footer/, welcome/
  calculator/          # Fee calculator
  booking/             # Flight request form + airport autocomplete
  ui/                  # Shared primitives: Tabs, Disclosure, Toast, Reveal, LangProvider
lib/
  i18n.ts              # Interface text in both languages, and page paths
  notices.ts           # Reads and validates content/notices
  site-content.ts      # Reads and validates services, FAQ and processing times
  constants.ts         # Phone, WhatsApp, address, email, site URL
  content.ts           # Stats, team, refund policy
  fees.ts              # Reads content/fees.json, finds the fee group for an age
  airports.ts, countries.ts, seo.ts, whatsapp.ts
```

## Deployment

Deploys to [Vercel](https://vercel.com) with zero configuration — it auto-detects the Next.js App Router project. Push to the connected Git branch, or run:

```bash
npx vercel
```
