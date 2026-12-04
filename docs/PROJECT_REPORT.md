# FINAL PROJECT REPORT — DOKTERS OP DE DIJK

**Date:** 4 December 2026
**Deliverable:** Independent premium redesign concept for presentation to Huisartsenpraktijk Schellingwoude.
**Status:** Complete — research, design system, 11 page types, verified links, responsive and accessibility testing, production build.

---

## 1. What was delivered

A complete Dutch-language website concept built as a statically generated Next.js application:

| Page | Purpose |
| --- | --- |
| `/` | Editorial homepage: hero with the two current GPs, dike panorama band, practice story, emergency notice, services, team, practical facts, registration, news, contact |
| `/over-ons` | Practice and village history, clearly dated timeline, landscape imagery |
| `/ons-team` | Verified current professionals only (Maartje Goedhart, Ernst van der Pasch, Inge Bos) |
| `/zorgaanbod` | Verified services, external resources, discontinued service noted honestly |
| `/praktische-informatie` | Opening hours, accessible accordion with 9 procedures, patient portal link |
| `/nieuwe-patienten` | Verified postcode criteria, official PDF link, no data-collecting form |
| `/spoed` | Distinct urgent / out-of-hours / 112 guidance; no simulated emergency function |
| `/contact-route` | Address, tel/mailto, schematic location drawing, real OSM link, travel details |
| `/nieuws` + 7 articles | Current news separated from explicitly labelled archive |
| `/privacy` | Summary of the original regulation with prominent source links |

Shared components: Header (responsive + mobile drawer), Footer, DemoNotice, PageHero, EmergencyNotice, Reveal, Accordion, LocationMap.

---

## 2. Research outcomes

- All 10 requested URLs were read, plus 20 additional internal pages discovered through the navigation, WordPress REST API enumeration and article cross-links.
- Every fact was classified A/B/C/D in `CLIENT_RESEARCH.md`; historical material is never presented as current.
- Key discrepancy found: the practice changed owner on **1 January 2026** (Paul Drosten → Ernst van der Pasch and Maartje Goedhart). The old site's staff list still contains former staff; the new concept only profiles the three currently published people.
- The 2026 flu-vaccination event (29 October 2026) is archived, not promoted.
- The old online-appointment page states booking was disabled during corona; the new site offers **only telephone appointments** and links the verified UwZorgOnline portal as a separate service.
- Scheepvaartkeuring is shown as discontinued, with the official ILT link.

---

## 3. Design direction

**Care rooted in place.** The supplied Workwire moodboard (warm/green tones, oak, stone, moss, biophilia) was translated into an editorial Dutch identity:

- Forest green #3E5443, deep olive, sage, terracotta #9E5F45 (deepened for AA contrast), warm sand and ivory.
- Instrument Serif for headlines + DM Sans for interface text; two families only, hosted locally.
- Asymmetric grids, hairline rules instead of repeated cards, selective arched image crops, restrained motion.
- Authentic local photography from the practice's own site dominates: the two GPs on a wooden bridge by a willow, the Schellingwouderdijk panorama, Oranjesluizen, Durgerdam harbour and the practice entrance. One CC0 Commons harbour image supplements the set. No generic medical stock, no invented staff imagery.
- Temporary typographic wordmark only; header, footer and favicon are structured so the final logo can be dropped in.

---

## 4. Verification performed

- `npm run typecheck` — clean.
- `npm run build` — clean; 23 static routes generated, ~103 kB shared first-load JS.
- Playwright checks at 1440×900, 768×1024 and 390×844: **no horizontal overflow**, no console errors, no broken images, exactly one `h1` per page, accordion keyboard/ARIA state working, mobile drawer opens with 6 links and closes with Escape.
- All 17 internal links crawled: **HTTP 200** on every destination; unknown route correctly returns 404.
- Lighthouse (Chrome) across 11 pages: **Accessibility 1.00, Best Practices 1.00, SEO 1.00 on every audited page** after contrast and accessible-name fixes.
- Final contrast decisions: all body text ≥ 4.5:1, large text ≥ 3:1 across ivory, sand, sage-light and forest surfaces.

---

## 5. Demo safeguards

- `DEMO_MODE = true` in `src/lib/config.ts` renders the removable notice and sets `robots.txt` to disallow indexing.
- No analytics, no tracking, no fake login, no patient forms, no simulated bookings.
- External services are labelled and open the verified official destinations.
- Nothing was published to the client's domain; this remains an independently deployable concept.

---

## 6. Open items for the practice (before any real launch)

1. Approve the trade name **DOKTERS OP DE DIJK** and supply final logo artwork.
2. Confirm Maartje Goedhart's full name (client brief says "Maartje Goedhart-Versnel"; the site publishes "Maartje Goedhart").
3. Confirm Inge Bos's current consultation hours (the old site is internally inconsistent).
4. Confirm whether Judith Chikata still works at the practice.
5. Confirm the 1022 postcode restriction and provide the current registration PDF.
6. Confirm whether the pharmacy links, parking tariff, bus 37 information and Mokumflex pilot are current.
7. Confirm the Travel Doctor / Wakibi partnership and whether online appointments are now available.
8. Supply a final privacy statement and cookie policy for the new domain.
9. Supply approved professional photography and interiors if available.

See `docs/CLIENT_RESEARCH.md` §13 for the full confirmation list.

---

## 7. Final art-direction refinement pass

A second senior-level audit was performed against the running site at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px, with section-level screenshots and code inspection. Changes made (identity preserved):

- **Typography:** hero reduced from ~104px to 75–76px (2 elegant lines), section headings to 34–44px, lead to 18px, labels lifted from 10–11px to 12px, body measure capped at 68ch.
- **Navigation:** full links now appear only at ≥1280px; at 1024–1279px a designed menu drawer replaces the wrapping desktop links. Wordmark proportions, single-line nav, calmer gaps, active/hover underlines, scroll shadow, and a two-column tablet drawer with direct contact/emergency access were added. Escape and body-scroll lock verified.
- **Hero:** decorative blur removed, caption card re-labelled “Uw huisartsen”, stamp resized, spacing and text width refined.
- **Emergency:** explicit “Spoed overdag · keuze 1” and “Buiten kantooruren” labels, larger clickable numbers, clearer helper text; 112 remains distinct.
- **Services:** taller editorial rows, larger descriptions, soft hover surface and arrow indicator on all breakpoints.
- **Team:** portraits harmonised with a light desaturation filter; role labels and availability text enlarged.
- **Practical information:** row spacing and label/value sizes improved for scanning.
- **News:** the empty travel placeholder was replaced with an authentic Schellingwoude harbour photograph; the fallback tile is now an intentional editorial design.
- **Location:** schematic map retained; a verified Google Maps destination link was added alongside OpenStreetMap.
- **Footer:** legal and informational text enlarged for readability.
- **Rhythm:** desktop section padding moderated from 112px to 104px; page heroes top-aligned with their imagery.

Validation after refinements: typecheck and production build clean; no horizontal overflow at any of the eight widths; no broken images or console errors; all internal links 200/404 as expected; menu, Escape, scroll lock and accordion verified; Lighthouse 1.00 for Accessibility, Best Practices and SEO on all 11 audited pages. DEMO_MODE and all privacy/safety constraints unchanged.

## 8. How to present

```bash
npm install
npm run dev
# open http://localhost:3000
```

Walk through: homepage first impression → emergency section → team → practical information accordion → news archive → mobile view. The presentation notice can be dismissed in the corner or removed globally with `DEMO_MODE = false`.
