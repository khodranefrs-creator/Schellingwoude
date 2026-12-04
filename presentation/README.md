# Website-redesignvoorstel — Dokters op de Dijk

`Dokters-op-de-Dijk-Website-Redesign-voorstel.pdf` is een 16 pagina’s tellende, redactioneel vormgegeven presentatie voor de praktijkeigenaren. Het document is volledig in het Nederlands en legt het creative concept **Care rooted in place**, de visuele identiteit en de ervaring voor patiënten uit met echte beelden van de gerealiseerde website.

## Inhoud

- Omslag, uitgangspositie en creatief concept.
- Visuele identiteit: kleuren, typografie en interface-elementen uit de website.
- Homepage, lokale fotografie, zorgaanbod, team, praktische informatie en spoed, contact.
- Desktop/mobiel-vergelijking, gebruiksgemak, structuur, technische kwaliteit en afsluiting.

## Bronnen van beeld en tekst

- **Screenshots**: `assets/screenshots/` bevat de originele, onbewerkte schermafbeeldingen van de draaiende website, gemaakt met Playwright/Chrome. Desktop 1440 px (ook volledige pagina’s), mobiel 390 px, inclusief mobiel menu.
- **Geoptimaliseerde kopieën**: `assets/optimized/` bevat JPEG-versies die alleen voor de PDF worden gebruikt, zodat het bestand eenvoudig te versturen blijft. De originele screenshots blijven ongewijzigd.
- **Lokale fotografie**: authentieke beelden van Schellingwoude, de dijk, de Oranjesluizen en Durgerdam uit `public/images/` van het project. Zie `docs/ASSET_CREDITS.md` voor bronnen en licenties.
- **Kleuren en lettertypen**: exact overgenomen uit `src/app/globals.css` en `public/fonts/` (Instrument Serif en DM Sans).
- **Feitelijke inhoud**: gebaseerd op `docs/CLIENT_RESEARCH.md`, met alleen gepubliceerde en geverifieerde informatie.

## Bronbestand en regeneratie

`presentatie.html` is de opmaakbron van de PDF. De PDF is gegenereerd met Chrome/Playwright via `page.pdf()` met A4 landscape, `printBackground: true` en `preferCSSPageSize: true`.

De presentatie is een onafhankelijk conceptontwerp en geen officiële websitepublicatie. De disclaimer staat op de laatste pagina.
