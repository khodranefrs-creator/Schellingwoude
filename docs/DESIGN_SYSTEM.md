# DESIGN SYSTEM — CARE ROOTED IN PLACE
### Design direction for the DOKTERS OP DE DIJK concept

## 1. Concept

**Care rooted in place.** A village GP practice whose care is inseparable from the dike, the water, the willow trees and the villages around it. The healthcare experience stays central; geography appears as a quiet, continuous undercurrent — in imagery, in an occasional coordinate, in the rhythm of the layout. The visual language is translated from the supplied Workwire interior moodboard (warm & green tones, natural stone, oak, biophilia) into a contemporary Dutch editorial digital identity.

**Not:** a hospital template, a tourism site, a card-and-gradient dashboard, or an AI-generated "medical" aesthetic.

---

## 2. Colour

Refined from the supplied moodboard swatches and the suggested starting palette. All text/background pairings are checked for contrast.

| Token | Hex | Use |
| --- | --- | --- |
| `forest` | `#3E5443` | Primary brand colour; dark sections, headings, footer (7.5:1 on ivory) |
| `forest-deep` | `#2B3A30` | Footer base, deep contrast text |
| `olive` | `#5E644B` | Secondary accent, labels, borders (5.7:1 on ivory) |
| `sage` | `#B8BEA8` | Soft surfaces, dividers |
| `sage-light` | `#DDE1D2` | Pale panels |
| `terracotta` | `#9E5F45` | Primary CTA, accents (4.6:1 on ivory, 5.0:1 with white text) |
| `terracotta-deep` | `#8A5038` | Small terracotta text on warm sand surfaces (4.8:1) |
| `terracotta-soft` | `#D6A78B` | Warm accents on dark green surfaces (5.6:1 on forest-deep) |
| `ochre` | `#C9A469` | Tiny accents, numerical markers |
| `sand` | `#E9DDCA` | Warm section backgrounds (stone/oak translation) |
| `ivory` | `#F7F5EF` | Page background |
| `white` | `#FFFFFF` | Cards, image mats |
| `ink` | `#2E332D` | Body text |
| `muted` | `#555C52` | Secondary text (5.2–6.3:1 across surfaces) |

**Rules:** No medical blue. Warm ivory and forest green dominate; terracotta is used sparingly (buttons, one underline, one rule). Accent colours never carry essential meaning without a text label.

---

## 3. Typography

- **Editorial serif:** *Instrument Serif* — large headlines, pull quotes, page titles, italic accent words. Warm, literary, Dutch-editorial character.
- **Humanist sans:** *DM Sans* — navigation, body, labels, buttons, data. Highly legible at small sizes and for less digital-confident readers.
- Two families only. Weights: DM Sans 400/500/600/700; Instrument Serif 400 + italic.
- Refined fluid scale (after art-direction audit):
  - Hero `clamp(3rem, 5.2vw, 4.75rem)` — 48px mobile → 75–76px desktop.
  - Page titles `clamp(2.5rem, 4.2vw, 3.75rem)`.
  - Section headings `clamp(2.125rem, 3vw, 2.75rem)` — 34–44px.
  - Lead `clamp(1.0625rem, 1.2vw, 1.125rem)`; body 16px; secondary text 14–15px.
  - Navigation 14px (15px on very large screens); buttons 14px; eyebrow/labels 12px.
- Generous measure: body text max 68ch; hero headline max 40rem.
- No text below 12px; touch targets ≥ 44px.

---

## 4. Layout & rhythm

- Container: max-width 1240px; gutters 24px mobile / 32px tablet / 48–64px desktop.
- Section spacing: 96–140px desktop, 64–80px mobile.
- Asymmetric 5/7, 7/5 and 4/8 column splits; intentional but quiet.
- Hairline rules (`1px sage`) instead of boxed cards where possible; avoid repetitive card grids.
- Organic shapes used selectively: arched image tops (radius `220px 220px 6px 6px`), one circular stamp, pill-shaped tags.
- Panoramic local photographs used as full-bleed "place bands" between content sections.
- Motion: restrained 300–500ms fade/translate on scroll where supported, disabled with `prefers-reduced-motion`.

---

## 5. Components

Header (utility strip + main nav + mobile drawer), Wordmark, Hero, PlaceBand, EmergencyNotice, SectionHeading, ServiceList, TeamProfile, PracticalFacts, RegistrationPanel, NewsSection, ContactLocation, Footer, DemoNotice, Badge, Accordion, ArrowLink, ExternalLinkMarker.

Reusable UI lives in `components/`; page copy lives in `lib/content.ts` and page files.

---

## 6. Accessibility

- WCAG 2.2 AA target. Contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text.
- Semantic landmarks, one `h1` per page, logical heading order.
- Visible focus ring in terracotta on all interactive elements.
- Keyboard-operable mobile menu and accordions; Escape closes menu.
- `aria-label` on icon links, descriptive alt text, `aria-hidden` on decorative elements.
- Reduced-motion media query; no auto-playing media.
- Touch targets ≥ 44px.
- All telephone numbers `tel:`, email `mailto:`, external links marked and opened safely.

---

## 7. Demo mode

`lib/config.ts` exports `DEMO_MODE = true`. It renders the removable notice "Conceptontwerp — niet de officiële website." Setting this flag to `false` removes all demo notices. No forms collect patient data; the patient portal and Travel Doctor links go to their real, verified destinations and are labelled as external.
