# CLIENT RESEARCH — DOKTERS OP DE DIJK
### Concept redesign for Huisartsenpraktijk Schellingwoude

**Research date:** 4 December 2026
**Official source:** https://huisartsenpraktijkschellingwoude.nl/
**Method:** Direct page reads of all published pages, WordPress REST API enumeration (`/wp-json/wp/v2/pages`, `/wp-json/wp/v2/posts`, `/wp-json/wp/v2/media`), and image-asset inventory.
**Status of this project:** Independent concept/demo. Nothing published to the client domain. All contact details below are the practice's own published details and are used for demonstration only.

---

## 1. Confidence classification

| Code | Meaning |
| --- | --- |
| **A** | Verified current information — published on the official site and not contradicted by a later source. |
| **B** | Published information requiring confirmation — live on the site but dated, internally inconsistent or likely to have changed. |
| **C** | Historical information — belongs to the practice history/archive, must never be presented as current. |
| **D** | Information unavailable — not found in any public source. |

---

## 2. Identity & location

| Fact | Detail | Status | Source |
| --- | --- | --- | --- |
| Published website identity | Huisartsenpraktijk Schellingwoude | A | Homepage |
| Trade name (client-supplied) | DOKTERS OP DE DIJK. **Not found anywhere on the existing website** — supplied by the client brief. Use as temporary typographic wordmark; do not present as an approved final logo. | B | Client brief; site scan |
| Address | Schellingwouderdijk 240, 1023 NL Amsterdam, Nederland | A | Homepage, Contact, Praktijkinformatie |
| Setting | Between the city (Amsterdam-Noord / tuindorp Nieuwendam) and the rural Waterland villages; beside the Oranjesluizen, opposite Zeeburgereiland, on the IJ. | A | Homepage, Historie |
| Surrounding villages | Durgerdam, Ransdorp, Holysloot, Zunderdorp (and Uitdam mentioned historically) | A | Homepage, Historie |
| Practice building | Purpose-built premises at nr. 240 since 1993; substantially extended in 2008 with consulting/treatment rooms and an exercise hall. | C | Historie |

---

## 3. Contact & telephone procedures

| Fact | Detail | Status | Source |
| --- | --- | --- | --- |
| Practice telephone | **020 490 42 31** | A | All pages |
| Repeat-prescription line | **020 491 02 87** | A | Homepage, Contact, Praktijkinformatie |
| Out-of-hours GP service (HAP) | **088 003 06 00** | A | All pages |
| Email | praktijk@huisartsenpraktijkschellingwoude.nl | A | Contact |
| Menu options | 1 = spoed (urgent); 2 = gesprek met de assistente; 3 = herhaalrecepten inspreken | A | Contact |
| Assistant availability by phone | Working days 08:00–10:00, 11:30–12:00, 13:30–16:30 | A | Contact |
| Opening hours | Monday–Friday 08:00–17:00 | A | Contact, Praktijkinformatie |
| Urgent during opening hours | Call practice number, choose 1 | A | Homepage, Praktijkinformatie |
| Urgent outside opening hours | Call HAP 088 003 06 00 — weekdays 17:00–08:00, weekends Friday 17:00–Monday 08:00, public holidays 08:00–next day 08:00 | A | Contact, Praktijkinformatie |
| Life-threatening emergency | Call **112** (general Dutch emergency number; not stated on the old site — added as standard safety guidance in the new design). | A (general) | National emergency guidance |
| **Discrepancy** | Homepage says "voor spoedgevallen zijn wij altijd bereikbaar via het praktijknummer"; Contact page directs patients to the HAP outside hours. New site follows the more precise Contact page. | — | Homepage vs Contact |

**Important:** The website must never imply it offers emergency help. Emergency content is informational only; all action happens via telephone.

---

## 4. People

### Current (published)

| Person | Role | Published availability | Status | Source |
| --- | --- | --- | --- | --- |
| Ernst van der Pasch | Huisarts; continues the practice from 1 Jan 2026 together with Maartje Goedhart | Monday, Thursday, Friday | A | Profile page; "Verandering in onze huisartsenpraktijk" (22 Oct 2025) |
| Maartje Goedhart | Huisarts; specific expertise: vrouwenzorg, echografie, reizigersvaccinatie. Continues the practice from 1 Jan 2026 | Monday morning, Tuesday and Wednesday all day, Thursday morning | A | Profile page; transition announcement |
| Maartje Goedhart (full name "Maartje Goedhart-Versnel") | Client brief gives this fuller name; the website only publishes "M. Goedhart" / "Maartje Goedhart" | — | B | Client brief vs site |
| Inge Bos | Praktijkondersteuner GGZ (POH-GGZ), started April 2026. Background: years as a manager in healthcare, career switch, trained as a rouwtherapist (grief counsellor); focus on understanding complaints, normalising, new insights, whole person (thoughts, feelings, body, environment). | POH GGZ spreekuur published as Tuesday 08:30–15:00 (see discrepancy below) | A/B | "Onze nieuwe POH GGZ" (15 Sep 2026); Praktijkinformatie |
| Judith Chikata | Doktersassistente; named as vaccinator for travel vaccinations (with Maartje Goedhart) | Not published | B | "Goed voorbereid op reis?" (15 Sep 2026) |
| Paul Drosten | Former practice owner / GP; stopped 31 Dec 2025, last working day 31-12-2025; farewell reception 12 Dec 2025. | — | C | "Brief Huisarts Drosten"; "Verandering…" |

### Historical / unconfirmed staff (must NOT be presented as current)

| Person | Published role | Status | Note |
| --- | --- | --- | --- |
| Roos Buitenhuis | Praktijkondersteuner Psychische Gezondheid, Tuesday | C | Listed on "Medewerkers" but superseded by Inge Bos (April 2026). |
| Jeannette Hartensveld | Praktijkondersteuner somatiek — diabetes, COPD/asthma, cardiovascular risk | C/B | Profile dated 2014; still listed on Medewerkers page. Role is confirmed as a service category on Praktijkinformatie but the named person is unverified. |
| Anita Simons – Dekker | Doktersassistente, Thursday & Friday | C | Profile dated 2014. |
| Evelien Broeder | Doktersassistente, Monday & Wednesday | C | Profile dated 2021. |
| Ellen Hoomans | Only present as an uploaded portrait in the media library; no published profile | D | Do not use. |
| Ed Simons, Maria Duijn | Former GPs, retired from the practice in 2020 | C | Historie. |
| C.S.D. de Heer | GP who ran the practice for 30 years until Oct 1990 | C | Historie. |

**Design rule:** Only Ernst van der Pasch, Maartje Goedhart and Inge Bos get named public profiles in the concept. Older portraits are not used. Where a professional photo is unavailable, use a neutral, clearly non-person placeholder.

---

## 5. Healthcare services (verified)

| Service | Description from official source | Status |
| --- | --- | --- |
| Huisartsenzorg / spreekuur | Every working day a morning and afternoon surgery, **by appointment only**. Appointment via the doktersassistente by phone or at the desk. The assistant asks the reason for the visit to assess who and when can best help. | A |
| Doktersassistente spreekuur | Blood pressure measurement, ear irrigation, injections, treating warts, smears (uitstrijkjes), lung function tests and similar procedures — appointment required. | A |
| Chronische zorg / POH somatiek | Practice nurse supports patients with diabetes mellitus, COPD/asthma and cardiovascular disease. | A (service) / B (named person) |
| POH GGZ | Psychologist / practice nurse supports patients with psychological complaints. | A |
| Reisadvies & reisvaccinaties | Personal travel advice and vaccinations tailored to destination and travel plans. Vaccinations by Maartje Goedhart and doktersassistente Judith Chikata; travel advice by an LCR-qualified physician; appointment via Travel Doctor. Each vaccination supports Wakibi. | B (verify before launch) |
| Griep- & pneumokokkenvaccinatie | Annual flu/pneumococcal vaccination campaign. 2026 session: Thu 29 Oct 2026, 12:00–16:00 at the practice. **Event has passed — archive it.** | C (archived) |
| Fysiotherapie / fysiofitness | GOED Fysiotherapie is housed in the same building; "goede samenwerking". | B |
| Scheepvaartkeuring | **Discontinued** — doctor Simons stopped after reaching pension age; patients referred to ILT list of approved physicians. Still in the old main navigation. | C |
| Bevolkingsonderzoek baarmoederhalskanker / opsporing suikerziekte | Old 2014 articles with negligible content. | C |

**No independent diagnosis or treatment advice may be added.** Service descriptions stay factual and link to the practice.

---

## 6. Practical procedures (verified)

| Topic | Official instruction | Status |
| --- | --- | --- |
| Making an appointment | Telephone the assistants or ask at the desk; assistant triages by asking the reason. Not possible to book same-day reliably ("niet altijd mogelijk om op dezelfde dag nog gezien te worden"). Cancel in good time if unable to attend. | A |
| Online appointment booking | Page "Online afspraak maken" states the online system was temporarily disabled during the corona pandemic and that assistant appointments cannot be planned online. **Do not offer online booking.** | C / D (unverified current state) |
| Repeat prescriptions — phone | Call 020 491 02 87 before 10:00; prescription ready the next day after 15:00 at the pharmacy, or home delivery if requested. Waterland pharmacy takes one day longer. | A |
| Repeat prescriptions — in person | Hand in old packaging at the practice; medicines ready next day after 15:00 at pharmacy (Waterland: +1 day). Nieuwendammer apotheek patients can hand in the old box at the pharmacy. | A |
| Pharmacy links | Nieuwendammer apotheek, Noordam apotheek, Waterland apotheek. **Two different URL sets are published** (`serviceapotheek.nl/.../herhalen` on Contact vs `leef.nl/herhaalservice/` on Praktijkinformatie; Boots URL differs too). Link to the official pharmacy websites, flag for confirmation. | A / B |
| Test results | Call preferably 08:00–11:00; the assistant tells the result; if further explanation is needed a callback appointment can be made. | A |
| Home visits | If unable to come to the practice for medical reasons, request a visit by telephone, preferably 08:00–11:00. | A |
| POH somatiek spreekuur | Monday, Tuesday and Thursday 09:00–17:00. | A |
| POH GGZ spreekuur | Praktijkinformatie: "iedere dinsdagdagochtend 08.30 – 15.00 uur". **Internally inconsistent** (morning but ends 15:00). | B |
| Complaints | Practice affiliated with Stichting Klachten & Geschillen Eerstelijnszorg (SKGE); LHV model complaint regulation PDF published. | A |
| Patient portal | UwZorgOnline: https://huisartsenpraktijkschellingwoude.uwzorgonline.nl/inloggen-en-registratie/app/ — online dossier access, making appointments, reading consultation notes, lab results, ordering repeat prescriptions. Account creation requires the practice to have the patient's email address. | A (URL) / B (functions) |

---

## 7. New patients

| Fact | Detail | Status |
| --- | --- | --- |
| Accepted postcodes | **1022** — only Elzenhagen-Noord and Jeugdland; **1023, 1024, 1026, 1027, 1028**. | A (published) / B (confirm before go-live) |
| First step | **Call the practice first** (020 490 42 31) before completing the registration form. | A |
| Registration PDF | `/wp-content/uploads/2017/12/inschrijfformulier-Huisartsenpraktijk-Schellingwoude.pdf` (several numbered variants exist in the media library). | B (verify current version) |
| Steps | Complete a separate form per family member → print → add date and signature → bring form, identity document and insurance card to the practice; assistant assists. | A |
| Leaving the practice | Notify by phone; give personal permission to share the medical record with the new GP; paper records may need to be collected. | A |
| **Design rule** | Do **not** build an online registration form that collects real patient data. Link to the official PDF and telephone number only. | — |

---

## 8. Route & accessibility

| Fact | Detail | Status |
| --- | --- | --- |
| Car | A10, exit S115 Schellingwoude; follow signs Schellingwoude, right at the roundabout, first exit; follow green signs "Parkeren bezoekers kerk". Large car park with reduced tariff because of the adjacent sports fields. | A / B (parking tariff confirm) |
| Public transport | Bus 37, stop Liergouw — 800 m / ~10 min walk. Follow green "Parkeren bezoekers kerk" signs. GVB / 9292 for journey planning. | B (service patterns change) |
| On-demand transport | Since 2018 a pilot "openbaar vervoer op aanvraag" for Landelijk Noord (Durgerdam, Holysloot, Ransdorp, Schellingwoude, Zunderdorp) via Staxi / Mokumflex, with a small contribution. | C / B |
| Map | Use an OpenStreetMap/Google Maps link or embedded map pointing to Schellingwouderdijk 240. | — |

---

## 9. History (all historical — label as such)

- Village Schellingwoude dates back to the 14th century; joined the municipality of Amsterdam in 1921; historically tied to Ransdorp, Holysloot, Zunderdorp, Durgerdam and Uitdam. Urban development brought Nieuwendam, the Schellingwouderbrug, Oranjesluizen and Zeeburger tunnel, yet characteristic dike houses and views over the meadows and the IJ remain. **C**
- Nescio (Frits Grönloh, 1882–1961) wrote about Schellingwoude and the IJ; the old site quotes two fragments. **C** — may be used as a subtle editorial quote, clearly attributed and dated.
- Practice taken over in October 1990 from Dr C.S.D. de Heer, who had run it for 30 years; Maria Duijn and Ed Simons expanded it to 3,100 patients; Paul Drosten took over in 2018; Duijn and Simons retired in 2020; Drosten transferred ownership on 1 Jan 2026 to Ernst van der Pasch and Maartje Goedhart. **C**
- Originally in the cellar of the dike house at Schellingwouderdijk 243; at nr. 240 since 1993; extended in 2008. **C**
- 2008 snapshot: 8 physiotherapists and 1 dietician working in the practice — do not present as current staffing. **C**
- 2025 transition: farewell reception Friday 12 December 2025, 14:00–16:00. **C** (past event).

---

## 10. Privacy, cookies & policies

| Fact | Detail | Status |
| --- | --- | --- |
| Privacy regulation | AVG + WGBO; purposes: care delivery, management/policy, support of research/education; confidentiality; security; retention for medical data generally 15 years from last treatment. Patient rights: information, inspection/copy, correction, deletion in certain cases, own statement, objection. | A (published 2018) / B (review) |
| Data exchange | With pharmacies, medical specialists, HAP (waarneembericht), LSP (with consent). | A/B |
| Cookies | Old site uses Google Analytics with masked IP, no data sharing with Google, remarketing off, User-ID off; processing agreement signed. | B |
| Complaints | SKGE and LHV model complaint regulation. | A |
| **Design rule** | New concept site has **no analytics, no tracking, no forms collecting health data**. Do not invent GDPR compliance claims. Link clearly to the original privacy page and the original complaint PDF. | — |

---

## 11. News & announcements

| Date (published) | Item | Status | Handling in new site |
| --- | --- | --- | --- |
| 15 Sep 2026 | Goed voorbereid op reis? — travel advice/vaccinations via Travel Doctor | A/B | Current news item; verify before launch. |
| 15 Sep 2026 | Onze nieuwe POH GGZ — Inge Bos | A | Current news item + team profile. |
| 15 Sep 2026 | GRIEPPRIK — 29 Oct 2026, 12:00–16:00 | C | **Archive** — the date has passed as of 4 Dec 2026. Never show as upcoming. |
| 6 Mar 2026 | Moet ik naar de dokter? — short triage banner linking to an image | B | Archive/news; no fake tool. |
| 22 Oct 2025 | Verandering in onze huisartsenpraktijk — handover | C | Archive; useful for "Over ons" history. |
| 22 Oct 2025 | Brief Huisarts Drosten | C | Archive. |
| 8 Jan 2025 | Enquête Praktijk — anonymous NPA accreditation questionnaire | C/B | Archive; external survey link may still be live. |
| 14 Nov 2022–2014 | Staff profiles, LSP, older health information | C | Archive / omitted. |

---

## 12. External resources (official destinations)

- Huisartsenpost Amsterdam — https://huisartsenpostenamsterdam.nl
- UwZorgOnline patient portal — https://huisartsenpraktijkschellingwoude.uwzorgonline.nl/inloggen-en-registratie/app/
- Travel Doctor — https://www.traveldoctor.nl/
- Thuisarts.nl (griep, pneumokokken) — https://www.thuisarts.nl/
- RIVM (griep, pneumokokken) — https://www.rivm.nl/
- Stichting Klachten & Geschillen Eerstelijnszorg — https://www.skge.nl/
- GOED Fysiotherapie — https://fysiotherapie-goed-amsterdamnoord.nl/
- GVB — https://www.gvb.nl/ · 9292 — https://www.9292.nl/ · Staxi Mokumflex — https://www.staxi.nl/mokumflex/
- ILT medical fitness for shipping — https://www.ilent.nl/onderwerpen/scheepvaart-algemeen/medische-keuring-scheepvaart
- LSP information — https://www.volgjezorg.nl/het-lsp
- Pharmacy repeat services — verify live URLs before launch.

---

## 13. Outstanding confirmation list

1. Approved use and final artwork of the trade name **DOKTERS OP DE DIJK** (not on old site).
2. Full name Maartje Goedhart-Versnel vs published "Maartje Goedhart".
3. Whether Judith Chikata is still working at the practice.
4. Current POH-GGZ consultation hours (08:30–15:00 vs "dinsdagochtend").
5. Current registration PDF version and the exact postal-code conditions.
6. Whether online appointments are currently available (old page says disabled since corona).
7. Current pharmacy repeat-prescription URLs.
8. Current parking tariff, bus 37 stop, and status of the Mokumflex pilot.
9. Whether the travel-vaccination partnership and Wakibi contribution remain active.
10. Whether the NPA patient survey is still open.
11. Current privacy statement / cookie policy for the new site.
12. Any newer practice photographs, interiors or staff portraits.

---

## 14. Visual asset research

**Client-owned assets (used in this concept only):** 9 authentic panoramic photographs from the old site's own theme folder — practice entrance, Oranjesluizen, Schellingwoudeburg, drawbridge to Ransdorp, dike and harbour of Durgerdam, Oranjesluis/Rijnkanaal, Schellingwouderdijk, church tower of Ransdorp, view from the Oranjesluizen. Plus the practice building, current staff portraits and the 2025 transition photograph. These are the client's own published assets and are used solely for this presentation concept; see `ASSET_CREDITS.md`.

**Openly licensed supplement:** "Haven Schellingwoude" by Gouwenaar, CC0 (Wikimedia Commons) — authentic local harbour scene, no attribution required. Other Commons candidates were reviewed but not used.

**Excluded:** Generic hospital/stock photography, AI-generated medical imagery, unrelated people presented as staff, old staff portraits of former employees.
