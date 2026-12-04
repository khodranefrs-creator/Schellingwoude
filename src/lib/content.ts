import { EXTERNAL } from "./config";

export const navigation = [
  { label: "Over ons", href: "/over-ons" },
  { label: "Ons team", href: "/ons-team" },
  { label: "Zorgaanbod", href: "/zorgaanbod" },
  { label: "Praktische informatie", href: "/praktische-informatie" },
  { label: "Nieuws", href: "/nieuws" },
  { label: "Contact & route", href: "/contact-route" },
] as const;

export type Service = {
  number: string;
  title: string;
  summary: string;
  detail: string;
  href: string;
  cta: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Huisartsenzorg",
    summary: "Iedere werkdag een ochtend- en middagspreekuur, uitsluitend op afspraak.",
    detail:
      "U belt de doktersassistente of vraagt aan de balie om een afspraak. Zij vraagt naar de reden van uw bezoek, zodat goed beoordeeld kan worden door wie en wanneer u het beste geholpen wordt.",
    href: "/praktische-informatie",
    cta: "Zo werkt afspraak maken",
  },
  {
    number: "02",
    title: "Doktersassistente",
    summary: "Voor bloeddruk, oren uitspuiten, injecties, uitstrijkjes en longfunctie.",
    detail:
      "De assistente voert verschillende kleine ingrepen uit. Hiervoor maakt u een afspraak via de praktijk. Zij is telefonisch bereikbaar op vaste momenten tijdens de werkdag.",
    href: "/praktische-informatie",
    cta: "Bereikbaarheid assistente",
  },
  {
    number: "03",
    title: "Chronische zorg",
    summary: "Begeleiding bij diabetes, COPD en astma en hart- en vaatziekten.",
    detail:
      "De praktijkondersteuner begeleidt patiënten met diabetes mellitus, COPD of astma en hart- en vaatziekten. Het spreekuur vindt plaats op maandag, dinsdag en donderdag.",
    href: "/praktische-informatie",
    cta: "Praktische informatie",
  },
  {
    number: "04",
    title: "POH GGZ",
    summary: "Ruimte voor psychische klachten, in gesprek met onze praktijkondersteuner.",
    detail:
      "Onze praktijkondersteuner GGZ begeleidt patiënten met psychische klachten. Samen kijkt u naar wat er speelt en wat u nodig heeft. U bent welkom; neem contact op voor een afspraak.",
    href: "/ons-team",
    cta: "Maak kennis met Inge Bos",
  },
  {
    number: "05",
    title: "Reisadvies & vaccinaties",
    summary: "Persoonlijk advies en vaccinaties afgestemd op uw bestemming.",
    detail:
      "Voor veel bestemmingen zijn vaccinaties en soms malariatabletten belangrijk. U maakt eenvoudig een afspraak via Travel Doctor; de vaccinaties worden in onze eigen praktijk gegeven.",
    href: EXTERNAL.travelDoctor,
    cta: "Naar Travel Doctor (extern)",
  },
  {
    number: "06",
    title: "Griep & pneumokokken",
    summary: "Seizoensgebonden vaccinaties voor kwetsbare groepen.",
    detail:
      "Ieder najaar nodigen wij patiënten uit voor de griep- en pneumokokkenvaccinatie. U ontvangt een uitnodiging met het tijdstip waarop u kunt komen. Actuele data vindt u in het nieuws.",
    href: "/nieuws",
    cta: "Bekijk het nieuwsarchief",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  focus?: string;
  availability: string;
  bio?: string;
};

export const team: TeamMember[] = [
  {
    name: "Maartje Goedhart",
    role: "Huisarts",
    image: "/images/maartje-goedhart.jpg",
    focus: "Vrouwenzorg, echografie en reizigersvaccinatie",
    availability: "Maandagochtend, dinsdag en woensdag de hele dag, donderdagochtend",
    bio: "Sinds 1 januari 2026 zet Maartje zich samen met Ernst in voor de praktijk. U kunt bij haar terecht voor algemene huisartsenzorg en voor haar specifieke deskundigheden.",
  },
  {
    name: "Ernst van der Pasch",
    role: "Huisarts",
    image: "/images/ernst-van-der-pasch.jpg",
    availability: "Maandag, donderdag en vrijdag",
    bio: "Ernst is sinds 1 januari 2026 een van de vaste huisartsen van de praktijk. Hij werkt met de vertrouwde zorg van hier en kijkt vooruit naar nieuwe initiatieven.",
  },
  {
    name: "Inge Bos",
    role: "Praktijkondersteuner GGZ",
    image: "/images/inge-bos.png",
    focus: "Rouw en verlies",
    availability: "Spreekuur in overleg — bel de praktijk voor een afspraak",
    bio: "Inge werkt sinds april 2026 als praktijkondersteuner GGZ. Na jaren als manager in de zorg maakte ze een carrièreswitch en verdiepte ze zich in rouw en verlies. Ze kijkt naar de hele mens: gedachten, gevoelens, het lichaam en de omgeving.",
  },
];

export type PracticalItem = {
  title: string;
  body: string[];
  list?: string[];
  note?: string;
};

export const practicalItems: PracticalItem[] = [
  {
    title: "Een afspraak maken",
    body: [
      "Het spreekuur van de huisarts is uitsluitend op afspraak. U belt de doktersassistente of vraagt aan de balie om een afspraak. De assistente vraagt naar de reden van uw bezoek om te beoordelen door wie en wanneer u het beste geholpen kunt worden.",
      "Kunt u niet komen of is de afspraak niet meer nodig? Geef dat dan zo vroeg mogelijk door. Op dezelfde dag gezien worden is helaas niet altijd mogelijk.",
    ],
    note: "Online inplannen is niet beschikbaar. Afspraken worden telefonisch of aan de balie gemaakt.",
  },
  {
    title: "Telefonisch bereikbaar",
    body: ["Bel de praktijk op 020 490 42 31. U krijgt de volgende keuzes:"],
    list: [
      "Keuze 1 — spoed",
      "Keuze 2 — gesprek met de assistente",
      "Keuze 3 — herhaalrecepten inspreken",
    ],
    note: "De assistenten zijn op werkdagen bereikbaar van 08:00–10:00, 11:30–12:00 en 13:30–16:30 uur.",
  },
  {
    title: "Herhaalrecepten",
    body: [
      "Bel de receptenlijn op 020 491 02 87 en spreek uw verzoek vóór 10:00 uur in. Het recept ligt de volgende dag na 15:00 uur klaar bij de apotheek, of wordt thuis bezorgd als u dat aangeeft. Bij de Waterlandapotheek duurt het een dag langer.",
      "U kunt uw oude verpakking ook afgeven bij de praktijk. Vraag uw herhaalrecept daarnaast aan via de website van uw eigen apotheek.",
    ],
    note: "Controleer de actuele herhaalservice op de website van uw apotheek.",
  },
  {
    title: "Uitslagen van onderzoek",
    body: [
      "Bel bij voorkeur tussen 08:00 en 11:00 uur naar de praktijk. De assistente vertelt u de uitslag. Als u nadere uitleg nodig heeft, kan zij een terugbelafspraak voor u maken.",
    ],
  },
  {
    title: "Visites",
    body: [
      "Kunt u vanwege medische redenen niet naar de praktijk komen? Vraag dan bij voorkeur tussen 08:00 en 11:00 uur telefonisch een visite aan.",
    ],
  },
  {
    title: "Buiten openingstijden",
    body: [
      "Van 17:00 tot 08:00 uur, in het weekend en op feestdagen kunt u voor spoed terecht bij de huisartsenpost. Bel 088 003 06 00. Geen spoed? Neem dan de volgende werkdag contact op met de praktijk.",
      "De huisartsenpost is bereikbaar op werkdagen van 17:00 tot 08:00 uur, van vrijdag 17:00 tot maandag 08:00 uur en op feestdagen van 08:00 tot de volgende dag 08:00 uur.",
    ],
  },
  {
    title: "Patiëntenomgeving",
    body: [
      "Via de beveiligde patiëntenomgeving van UwZorgOnline kunt u uw medisch dossier bekijken, afspraken maken, uitslagen inzien en herhaalrecepten bestellen. Het is belangrijk dat uw e-mailadres bij de praktijk bekend is om een account aan te maken.",
    ],
    note: "De patiëntenomgeving is een externe, beveiligde dienst van de praktijk.",
  },
  {
    title: "Verhuizen of uitschrijven",
    body: [
      "Gaat u verhuizen? Geef dat dan telefonisch door aan de praktijk. U geeft persoonlijk toestemming om uw medisch dossier met uw nieuwe huisarts te delen. Als er nog een papieren dossier aanwezig is, laten wij het u weten; u kunt het dan bij ons ophalen.",
    ],
  },
  {
    title: "Klachten",
    body: [
      "De praktijk is aangesloten bij de Stichting Klachten & Geschillen Eerstelijnszorg. Wilt u iets bespreken? Neem dan in eerste instantie contact op met de praktijk.",
    ],
  },
];

export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  status: "current" | "archived";
  category: string;
  excerpt: string;
  image?: string;
  body: string[];
  note?: string;
  external?: { label: string; href: string };
};

export const news: NewsArticle[] = [
  {
    slug: "goed-voorbereid-op-reis",
    title: "Goed voorbereid op reis?",
    date: "2026-09-15",
    dateLabel: "15 september 2026",
    status: "current",
    category: "Actueel",
    excerpt:
      "Voor veel bestemmingen zijn vaccinaties en soms malariatabletten belangrijk. Bij onze praktijk kunt u terecht voor persoonlijk reisadvies en reisvaccinaties.",
    image: "/images/haven-schellingwoude.jpg",
    body: [
      "Ga je binnenkort op reis? Voor veel bestemmingen zijn vaccinaties en soms malariatabletten belangrijk. Bij onze praktijk kun je terecht voor persoonlijk reisadvies en reisvaccinaties, afgestemd op jouw bestemming en reisplannen.",
      "Maak eenvoudig een afspraak via Travel Doctor. De vaccinaties worden in onze eigen praktijk gegeven door Maartje Goedhart en doktersassistente Judith Chikata. Het reisadvies komt van een LCR-gekwalificeerde arts.",
      "Met iedere vaccinatie steun je Wakibi. Controleer vooraf altijd het actuele advies voor jouw bestemming.",
    ],
    external: { label: "Afspraak via Travel Doctor (extern)", href: EXTERNAL.travelDoctor },
    note: "Reisadviezen kunnen veranderen. Controleer de actuele situatie vóór uw reis bij de officiële bronnen.",
  },
  {
    slug: "onze-nieuwe-poh-ggz",
    title: "Onze nieuwe POH GGZ",
    date: "2026-09-15",
    dateLabel: "15 september 2026",
    status: "current",
    category: "Actueel",
    excerpt:
      "Mijn naam is Inge Bos en vanaf april 2026 werk ik als praktijkondersteuner GGZ binnen onze praktijk.",
    image: "/images/inge-bos.png",
    body: [
      "Mijn naam is Inge Bos en vanaf april 2026 werk ik als praktijkondersteuner GGZ binnen onze praktijk. Na jarenlang gewerkt te hebben als manager in de zorg heb ik een carrièreswitch gemaakt. Vanuit mijn interesse in wat mensen beweegt en helpt, heb ik mij verdiept in rouw en verlies. Ik ben opgeleid tot rouwtherapeut en dit is een belangrijk onderdeel van mijn werk.",
      "In gesprekken vind ik het belangrijk om samen te kijken naar wat er speelt en wat u nodig heeft. Ik help u om klachten beter te begrijpen, te normaliseren en nieuwe inzichten te krijgen. Daarbij kijk ik naar de hele mens: naar gedachten, gevoelens, het lichaam en de invloed van uw omgeving.",
      "Soms helpt één gesprek om weer verder te kunnen. Soms is er meer tijd nodig om patronen te begrijpen en nieuwe stappen te zetten. Veel mensen lopen alleen rond met hun zorgen. Het delen van wat u bezighoudt kan een eerste stap zijn naar meer rust en veerkracht. U bent welkom.",
    ],
  },
  {
    slug: "griepprik-2026",
    title: "Griep- en pneumokokkenvaccinatie 2026",
    date: "2026-09-15",
    dateLabel: "15 september 2026",
    status: "archived",
    category: "Archief",
    excerpt:
      "De griepprikdag van 2026 was op donderdag 29 oktober, van 12:00 tot 16:00 uur in de praktijk.",
    image: "/images/griepprik.jpg",
    body: [
      "De griep- en pneumokokkenvaccinatie 2026 vond plaats op donderdag 29 oktober, van 12:00 tot 16:00 uur in de praktijk aan de Schellingwouderdijk 240. Deze bijeenkomst is afgelopen.",
      "Patiënten die in aanmerking kwamen ontvingen een uitnodiging. Bij de volgende vaccinatiecampagne ontvangt u opnieuw bericht van de praktijk. Neem uw uitnodiging dan mee.",
      "Meer informatie over griep en de griepprik vindt u bij Thuisarts en het RIVM.",
    ],
    note: "Dit is een archiefbericht. De genoemde datum is verstreken.",
    external: { label: "Informatie bij Thuisarts (extern)", href: EXTERNAL.thuisarts },
  },
  {
    slug: "moet-ik-naar-de-dokter",
    title: "Moet ik naar de dokter?",
    date: "2026-03-06",
    dateLabel: "6 maart 2026",
    status: "archived",
    category: "Patiënteninformatie",
    excerpt:
      "Twijfelt u of een bezoek aan de huisarts nodig is? Beantwoord een paar korte vragen en ontvang direct een eerste advies.",
    body: [
      "Twijfelt u of een bezoek aan de huisarts nodig is? Op de website van de praktijk stond een korte keuzehulp waarmee u in ongeveer een minuut een eerste advies kreeg.",
      "Deze informatie is gearchiveerd. Twijfelt u? Bel de praktijk; de assistente helpt u graag verder. Bij levensgevaar belt u altijd 112.",
    ],
    note: "Dit bericht is gearchiveerd; de oorspronkelijke keuzehulp is niet meer actief.",
  },
  {
    slug: "verandering-in-de-praktijk",
    title: "Verandering in onze huisartsenpraktijk",
    date: "2025-10-22",
    dateLabel: "22 oktober 2025",
    status: "archived",
    category: "Geschiedenis",
    excerpt:
      "Per 1 januari 2026 stopte huisarts Drosten. De praktijk wordt voortgezet door Ernst van der Pasch en Maartje Goedhart.",
    image: "/images/maartje-ernst.jpg",
    body: [
      "Per 1 januari 2026 stopte huisarts Drosten met zijn werkzaamheden. De praktijk wordt met veel enthousiasme voortgezet door Ernst van der Pasch en Maartje Goedhart.",
      "U kunt blijven rekenen op de vertrouwde zorg die u gewend bent, met daarnaast nieuwe initiatieven en vernieuwing om de zorg nog beter te maken.",
      "Op vrijdag 12 december 2025 was er een bijeenkomst in de praktijk om afscheid te nemen van huisarts Drosten en kennis te maken met de nieuwe huisartsen.",
    ],
    note: "Dit bericht is onderdeel van de praktijkgeschiedenis.",
  },
  {
    slug: "brief-huisarts-drosten",
    title: "Brief van huisarts Drosten",
    date: "2025-10-22",
    dateLabel: "22 oktober 2025",
    status: "archived",
    category: "Geschiedenis",
    excerpt:
      "Een afscheidsbrief over de overdracht van het praktijkhouderschap per 1 januari 2026.",
    body: [
      "Betreft: overname huisartsenpraktijk Schellingwoude. Via deze brief liet Paul Drosten weten dat hij per 1 januari 2026 het praktijkhouderschap overdraagt aan zijn opvolgers. Zijn laatste werkdag in de praktijk was 31 december 2025.",
      "De praktijk wordt voortgezet door Ernst van der Pasch en Maartje Goedhart.",
    ],
    note: "Dit is een historisch document.",
  },
  {
    slug: "patientenenquete",
    title: "Patiëntenenquête",
    date: "2025-01-08",
    dateLabel: "8 januari 2025",
    status: "archived",
    category: "Archief",
    excerpt:
      "Anonieme vragenlijst als onderdeel van de praktijkaccreditering door de NPA.",
    body: [
      "De praktijk nodigde patiënten uit om deel te nemen aan een anonieme enquête van ongeveer vijf minuten. Het onderzoek maakte deel uit van de praktijkaccreditering, waarmee de zorgverlening door een onafhankelijke partij wordt getoetst.",
      "Medische vragen konden niet via de vragenlijst worden beantwoord; daarvoor kon men de praktijk bellen.",
    ],
    note: "Deze enquête is gearchiveerd.",
  },
];

export const currentNews = news.filter((item) => item.status === "current");
export const archivedNews = news.filter((item) => item.status === "archived");

export function getArticle(slug: string) {
  return news.find((item) => item.slug === slug);
}
