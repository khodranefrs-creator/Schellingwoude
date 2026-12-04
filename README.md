# DOKTERS OP DE DIJK — concept website

Independent redesign concept for Huisartsenpraktijk Schellingwoude. **Not the official website.**

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Lucide icons · locally hosted DM Sans + Instrument Serif · statically generated.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run typecheck
```

## Demo mode

`src/lib/config.ts` → `DEMO_MODE = true` renders the removable notice
"Conceptontwerp — niet de officiële website." and blocks indexing via `robots.ts`.
Set it to `false` for a clean presentation build.

No forms collect patient data. The UwZorgOnline patient portal and Travel Doctor links
point to their real, verified destinations and are marked as external.

## Documentation

- `docs/CLIENT_RESEARCH.md` — verified facts with A/B/C/D confidence labels and discrepancies
- `docs/CONTENT_INVENTORY.md` — old pages → new destinations
- `docs/DESIGN_SYSTEM.md` — palette, typography, layout and accessibility rules
- `docs/ASSET_CREDITS.md` — image sources and licences
- `docs/PROJECT_REPORT.md` — final delivery report

## Pages

`/`, `/over-ons`, `/ons-team`, `/zorgaanbod`, `/praktische-informatie`,
`/nieuwe-patienten`, `/spoed`, `/contact-route`, `/nieuws`, `/nieuws/[slug]`, `/privacy`.
