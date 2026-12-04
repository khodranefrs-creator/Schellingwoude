/**
 * Single switch for the presentation notice. Set to false for a clean preview.
 * This project is an independent concept and is never connected to real patient systems.
 */
export const DEMO_MODE = true;

export const SITE = {
  name: "DOKTERS OP DE DIJK",
  publishedName: "Huisartsenpraktijk Schellingwoude",
  village: "Schellingwoude",
  city: "Amsterdam",
  url: "https://concept.doktersopdedijk.example",
  description:
    "Persoonlijke huisartsenzorg aan de Schellingwouderdijk, tussen Amsterdam en Waterland. Bekijk ons zorgaanbod, onze huisartsen en alle praktische informatie.",
} as const;

export const CONTACT = {
  phone: "020 490 42 31",
  phoneHref: "tel:+31204904231",
  prescriptions: "020 491 02 87",
  prescriptionsHref: "tel:+31204910287",
  hap: "088 003 06 00",
  hapHref: "tel:+318800300600",
  emergency: "112",
  email: "praktijk@huisartsenpraktijkschellingwoude.nl",
  addressLines: ["Schellingwouderdijk 240", "1023 NL Amsterdam", "Nederland"],
} as const;

export const EXTERNAL = {
  hap: "https://huisartsenpostenamsterdam.nl",
  portal:
    "https://huisartsenpraktijkschellingwoude.uwzorgonline.nl/inloggen-en-registratie/app/",
  registrationPdf:
    "https://huisartsenpraktijkschellingwoude.nl/wp-content/uploads/2017/12/inschrijfformulier-Huisartsenpraktijk-Schellingwoude.pdf",
  complaintPdf:
    "https://huisartsenpraktijkschellingwoude.nl/wp-content/uploads/2018/11/lhv-modelklachtenregeling_wkkgz_patientenversie.pdf",
  privacyOriginal: "https://huisartsenpraktijkschellingwoude.nl/privacybeleid/",
  travelDoctor: "https://www.traveldoctor.nl/",
  physiotherapy: "https://fysiotherapie-goed-amsterdamnoord.nl/",
  gvb: "https://www.gvb.nl/",
  plan9292: "https://www.9292.nl/",
  staxi: "https://www.staxi.nl/mokumflex/",
  skge: "https://www.skge.nl/",
  boots: "https://www.bootsapotheek.nl/",
  ilt: "https://www.ilent.nl/onderwerpen/scheepvaart-algemeen/medische-keuring-scheepvaart",
  thuisarts: "https://www.thuisarts.nl/",
  rivm: "https://www.rivm.nl/",
  maps: "https://www.openstreetmap.org/?mlat=52.3856&mlon=4.9651#map=17/52.3856/4.9651",
  googleMaps:
    "https://www.google.com/maps/search/?api=1&query=Schellingwouderdijk%20240%2C%201023%20NL%20Amsterdam",
} as const;
