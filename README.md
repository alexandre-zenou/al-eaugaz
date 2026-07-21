# MDS Cantal

Site vitrine pour **MDS Cantal**, expert en génie climatique à Aurillac (Cantal) — chauffage, pompes à chaleur, climatisation, VMC, biomasse. Certifié RGE. Membre du réseau Axenergie. Next.js (App Router, TS) + Tailwind v4, déployé sur Vercel.

## Développement

```bash
npm install
cp .env.example .env.local   # ajouter RESEND_API_KEY pour le formulaire de devis
npm run dev                  # http://localhost:3000
npm run build                # build de production
```

## Structure

- **Contenu / NAP / copy :** `src/lib/site.ts` (source unique de vérité — éditer ici).
- **Tokens de marque :** `src/app/globals.css` (`@theme`) — palette azure + aqua.
- **Sections :** `src/components/sections`. **Primitives :** `src/components/ui`.
- **API formulaire devis :** `src/app/api/devis/route.ts` → Resend (`src/lib/email.ts`).
- **SEO :** `metadata` par route, `sitemap.ts`, `robots.ts`, JSON-LD via `src/lib/schema.ts`.

## Checklist avant mise en ligne

1. Compléter SIRET et assurance dans `mentions-legales/page.tsx`.
2. Configurer `RESEND_API_KEY` (+ `DEVIS_TO` / `DEVIS_FROM`) dans les variables Vercel.
3. Mettre à jour `site.url` avec le vrai domaine une fois connecté.
4. Lancer `/benchmark` (CWV) et `seo-audit` avant le go-live.

Voir `CLAUDE.md` pour l'architecture complète et les conventions.
