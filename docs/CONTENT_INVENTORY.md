# CONTENT INVENTORY — OLD → NEW
### Mapping every existing page to its destination in the concept website

Legend: **A** verified current · **B** confirm · **C** historical/archive · **D** unavailable.

| # | Old page (source URL) | Content | New destination | Status / treatment |
| --- | --- | --- | --- | --- |
| 1 | `/` | Welcome text, location, practice context, GOED Fysiotherapie, latest news, opening hours, emergency, waarneming, GP days, privacy & complaint links | `/` (homepage) — split across Hero, PracticeStory, ServiceGrid, NewsSection, Practical summary, Contact band, Footer | A |
| 2 | `/contact-huisartsen/` | Phone menu 1–3, assistant hours, address, email, out-of-hours, travel, parking, repeat scripts, "Moet ik naar de dokter?" | `/contact-route` + `/spoed` + `/praktische-informatie` (repeat scripts) | A; travel details B |
| 3 | `/praktijkinformatie-huisartsenpraktijk-schellingwoude/` | Opening hours, GP surgery, assistant surgery, POH surgery, POH GGZ, repeat prescriptions, results, home visits, waarneming, privacy/SKGE | `/praktische-informatie` (main source) + `/zorgaanbod` + `/spoed` | A; POH GGZ hours B |
| 4 | `/historie-huisartsenpraktijk-schellingwoude/` | Village history, Nescio quotes, practice ownership timeline, 2008 expansion | `/over-ons` — clearly dated historical timeline | C, used as history |
| 5 | `/huisarts/` | Maartje Goedhart profile, expertise, availability | `/ons-team` | A |
| 6 | `/huisarts-e-van-der-pasch/` | Ernst van der Pasch profile, availability | `/ons-team` | A |
| 7 | `/inschrijven-huisarts-schellingwoude/` | Postcode criteria, steps, PDF, uitschrijven | `/nieuwe-patienten` | A; criteria & PDF B |
| 8 | `/privacybeleid/` | Full privacy regulation, cookies | `/privacy` — summary + prominent link to the original policy; no invented compliance claims | A/B |
| 9 | `/onze-nieuwe-poh-ggz/` | Inge Bos introduction and approach | `/ons-team` + `/zorgaanbod` (POH GGZ) + `/nieuws/onze-nieuwe-poh-ggz` | A |
| 10 | `/goed-voorbereid-op-reis/` | Travel vaccinations, Travel Doctor, Wakibi | `/zorgaanbod` (travel) + `/nieuws/goed-voorbereid-op-reis` | B |
| 11 | `/griepprik/` | 2026 flu/pneumococcal campaign, 29 Oct 2026 | `/nieuws/griepprik-2026` — marked **archived** with past-event notice; not on homepage | C |
| 12 | `/moet-ik-naar-de-dokter/` | Triage banner, "within 1 minute" | `/nieuws/moet-ik-naar-de-dokter` — archived, no fake tool | B/C |
| 13 | `/verandering-in-onze-huisartsenpraktijk/` | 1 Jan 2026 handover to Ernst & Maartje | `/over-ons` (history) + `/nieuws/verandering-in-de-praktijk` (archived) | C |
| 14 | `/brief-huisarts-drosten/` | Farewell letter, 31 Dec 2025 | `/nieuws/brief-huisarts-drosten` — archived | C |
| 15 | `/enquete-praktijk/` | NPA accreditation questionnaire | `/nieuws/enquete-praktijk` — archived; external link kept with clear "external" marking | C/B |
| 16 | `/patientenomgeving/` | UwZorgOnline portal, account creation, features | `/praktische-informatie` (patiëntenomgeving section) — verified external link, no fake login | A/B |
| 17 | `/online-afspraak-maken/` | Online booking disabled since corona; assistant appointments by phone | `/praktische-informatie` — explicitly state appointments are by telephone; no booking widget | C |
| 18 | `/scheepvaartkeuring-zeevaart-en-binnenvaart/` | Service discontinued, ILT referral | `/zorgaanbod` — small "not available" note with ILT link; not in navigation | C |
| 19 | `/onderwerp/medewerkers/` | Staff listing (incl. former staff) | `/ons-team` — only current profiles; former profiles omitted | mixed |
| 20 | `/onderwerp/actuele-informatie-van-de-huisartsenpraktijk/` | News category | `/nieuws` | — |
| 21 | `/onderwerp/patienteninformatie/` | Patient information category | `/praktische-informatie` (patient information block) | — |
| 22 | `/poh-somatiek-2/` (2019) | Empty article | omitted | C |
| 23 | `/poh-ggz-psycholoog/` (2014) | Roos Buitenhuis | omitted (superseded) | C |
| 24 | `/praktijkondersteuner-jeanette-hartensveld/` (2014) | Jeanette Hartensveld | omitted; role covered generically under Zorgaanbod | C |
| 25 | `/doktersassistente-anita-simons-dekker/` (2014) | Anita Simons-Dekker | omitted | C |
| 26 | `/doktersassistente-evelien-broeder/` (2021) | Evelien Broeder | omitted | C |
| 27 | `/bevolkingsonderzoek-baarmoederhalskanker/` (2014) | Minimal content | omitted | C |
| 28 | `/opsporing-suikerziekte/` (2014) | Minimal content | omitted | C |
| 29 | `/lsp-doet-u-mee/` (2022) | LSP consent information | `/praktische-informatie` — short block with official external links | C/B |
| 30 | PDF: `inschrijfformulier-...pdf` | Registration form | `/nieuwe-patienten` — direct PDF link only | B |
| 31 | PDF: `lhv-modelklachtenregeling_wkkgz_patientenversie.pdf` | Complaints procedure | `/privacy` — direct PDF link | A |
| 32 | External: huisartsenpostenamsterdam.nl | Out-of-hours service | `/spoed`, header emergency strip | A |
| 33 | External: traveldoctor.nl | Travel appointment booking | `/zorgaanbod`, `/nieuws/goed-voorbereid-op-reis` | B |
| 34 | External: uwzorgonline.nl | Patient portal | `/praktische-informatie` | A |
| 35 | External: fysiotherapie-goed-amsterdamnoord.nl | Physiotherapy in the same building | `/over-ons`, `/zorgaanbod` | B |
| 36 | Images: theme `slides/1–9.jpg` | Authentic local panoramas | Distributed across homepage, Over ons, Contact; used as editorial bands | A (client-owned) |

---

## New page tree

```
/                         Home — "Care rooted in place"
/over-ons                 Over ons — story, landscape, history
/ons-team                 Ons team — current professionals
/zorgaanbod               Zorgaanbod — verified services
/praktische-informatie    Praktische informatie — procedures, accordions
/nieuwe-patienten         Nieuwe patiënten — criteria & official PDF
/spoed                    Spoed — emergencies & out-of-hours
/contact-route            Contact & route — address, travel, parking
/nieuws                   Nieuws — current + archived
/nieuws/[slug]            Individual article pages
/privacy                  Privacy — summary + original documents
```

**Navigation (desktop):** Over ons · Ons team · Zorgaanbod · Praktische informatie · Nieuws · Contact
**Utility:** Spoed (always visible) · Praktijknummer (tel link) · Inschrijven (primary CTA)
**Not in navigation:** Nieuwe patiënten and Spoed are reachable from header/footer/homepage CTAs; privacy in footer; patient portal under Praktische informatie.
