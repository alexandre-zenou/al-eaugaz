@AGENTS.md

# CLAUDE.md — À l'eau gaz

A marketing/brochure website for **À l'eau gaz** (raison sociale *A L'EAUGAZ VERT*),
an artisan **chauffagiste & plombier** in **Villiers-sur-Marne (94)** — confort
thermique: pompe à chaleur, chaudière gaz, climatisation réversible, plomberie,
eau chaude sanitaire, rénovation salle de bain, rénovation énergétique. Built on
Next.js + React and deployed to Vercel. Part of the **orvane** studio — studio-wide
conventions live in `../../CLAUDE.md` and `../../docs/PLAYBOOK.md`. This file holds
what's specific to À l'eau gaz.

> Adapted from the 7-MDS skeleton. NAP and some content are realistic
> placeholders (see `brief.md` — email, exact street, hours, Google rating, SIRET
> still to confirm). Swap real details in `src/lib/site.ts` — it's the single
> source of truth.

## The client
Artisan RGE & Professionnel du Gaz (PG), Villiers-sur-Marne. Trades: pompe à chaleur
(air/air, air/eau), chauffage & chaudière gaz, climatisation réversible, plomberie
générale, dépannage & entretien, eau chaude sanitaire, rénovation salle de bain,
rénovation énergétique (MaPrimeRénov'/CEE). Audience: residents + professionnels in
the Val-de-Marne and east of Paris. Goal: phone calls, WhatsApp, and devis requests.
Conversion-first, local-SEO-led. Language: French only. Signature: « 20° – votre
confort toute l'année », « expert en confort thermique depuis 30 ans ».

## Stack
Next.js 16 (App Router, TS) · React 19 · Tailwind v4 (CSS-first tokens) · `motion`
(framer-motion) + GSAP for animation · Tabler icons · deployed on Vercel.
Backend: minimal. The devis form posts to `src/app/api/devis/route.ts` (Zod-validated,
honeypot + best-effort rate-limit) and delivers via Resend (`src/lib/email.ts`): a lead
email to the artisan plus an auto-confirmation to the prospect. No DB. Needs
`RESEND_API_KEY` in env (see `.env.example`); optional `DEVIS_TO` / `DEVIS_FROM`.

## Brand tokens (in `src/app/globals.css` `@theme`)
- Colors: **petrol-teal** `azure-*` (primary — the "eau" / confort side), **warm
  flame-amber** `aqua-*` (accent — the "gaz" / warmth spark), `ice` surfaces,
  `ink` / `muted` text, `line` hairlines. The token NAMES are inherited from the
  base skeleton so every component re-themes at once; the VALUES are À l'eau gaz's
  own — a "20°" thermal-comfort identity (cool water + warm gas), deliberately
  distinct from the cool-blue MDS/Gokelaere source.
- Type: `font-display` = Sora (headlines), `font-sans` = Manrope (body).
- Feeling: clean, modern, trustworthy, warm-but-technical.
These values are À l'eau gaz's own — never shared with another client.

## Architecture
- `src/lib/site.ts` — all NAP + French copy + services/zones/faq (edit content here).
  Includes a `whatsapp` field (display + wa.me link) used in contact + copy.
- `src/lib/schema.ts` — JSON-LD builders (HVACBusiness/LocalBusiness, Service, FAQ,
  Breadcrumb).
- `src/components/seo/JsonLd.tsx` — injects JSON-LD via element `textContent`.
- `src/components/ui` — primitives (Button, Container, Icon, Logo, Reveal, ServiceCard,
  SectionHeading, HeroBackground [radial glow, re-themed teal/amber], image-swiper
  [hero gallery], ZonesMap [Leaflet map centred on Villiers-sur-Marne / 94]).
- `src/components/sections` — Hero, EmergencyBand, Services [bento], Method [timeline],
  Brands, Zones, Testimonials, Faq, CtaBand, PageHeader, DevisForm.
- `src/components/layout` — Header, Footer.
- Routes: `/`, `/services`, `/services/[slug]` (8 SSG), `/zones`, `/a-propos`,
  `/contact`, `/mentions-legales`.

## Conventions
- SEO + Core Web Vitals are launch blockers. Every indexable page sets `metadata`
  + canonical, and emits JSON-LD. `sitemap.ts` + `robots.ts` are wired.
- All motion is gated behind `prefers-reduced-motion`; reveals fall back to visible
  without JS (`<noscript>` rule + `data-reveal`).
- Copy is written by us; source it in `site.ts`.
- Accessibility baseline WCAG AA (keyboard nav, focus rings, alt text, contrast).

## Dev
`npm install` then `npm run dev` (Turbopack). A harmless workspace-root warning may
appear because of stray lockfiles above the project; it doesn't affect Vercel.

## Deploy
`/ship` or `/land-and-deploy` → Vercel project `aleaugaz` (to be created).
