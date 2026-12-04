import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import EmergencyNotice from "@/components/EmergencyNotice";
import LocationMap from "@/components/LocationMap";
import Reveal from "@/components/Reveal";
import { CONTACT, EXTERNAL } from "@/lib/config";
import { currentNews, services, team } from "@/lib/content";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="page-shell relative grid gap-12 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-14">
        <div>
          <p className="eyebrow flex items-center gap-3 text-[0.6875rem] tracking-[0.12em] sm:text-[0.75rem] sm:tracking-[0.16em]">
            <span className="h-px w-8 shrink-0 bg-terracotta" aria-hidden="true" />
            Huisartsenpraktijk Schellingwoude
          </p>
          <h1 className="display display-xl mt-6 max-w-[40rem] !leading-[1.06] text-balance">
            Persoonlijke zorg, midden in het <span className="italic-accent">groen.</span>
          </h1>
          <p className="lead mt-7 max-w-[34rem]">
            Wij zijn de huisartsenpraktijk aan de Schellingwouderdijk — op de rand van Amsterdam en
            Waterland. Kleinschalig, persoonlijk en dichtbij. Met aandacht voor u, en voor wat hier
            speelt.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/contact-route" className="btn btn-primary">
              Neem contact op <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/zorgaanbod" className="btn btn-outline">
              Bekijk ons zorgaanbod
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-sage pt-6 text-sm text-muted">
            <span className="flex items-center gap-2">
              <Clock3 size={16} className="text-olive" aria-hidden="true" />
              Ma–vr 08:00–17:00 uur
            </span>
            <a href={CONTACT.phoneHref} className="flex items-center gap-2 font-semibold text-forest hover:text-terracotta">
              <Phone size={16} className="text-olive" aria-hidden="true" />
              {CONTACT.phone}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
          <div className="arch-image aspect-[4/5] w-full bg-sand">
            <Image
              src="/images/maartje-ernst.jpg"
              alt="Maartje Goedhart en Ernst van der Pasch staan op een houten brug bij de wilgen aan het water"
              width={1000}
              height={2165}
              className="h-full w-full object-cover object-[50%_36%]"
              priority
              sizes="(max-width: 1024px) 90vw, 40vw"
            />
          </div>
          <div className="absolute -bottom-6 left-3 right-3 rounded-sm border border-sage/70 bg-ivory/95 p-4 shadow-[0_18px_40px_-24px_rgba(43,58,48,0.5)] backdrop-blur md:-left-8 md:right-auto md:max-w-xs md:p-5">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-olive">
              Uw huisartsen
            </p>
            <p className="mt-2 font-serif text-[1.125rem] leading-snug text-forest-deep">
              Maartje Goedhart &amp; Ernst van der Pasch
            </p>
            <p className="mt-1.5 text-[0.8125rem] text-muted">Sinds 1 januari 2026</p>
          </div>
          <div className="absolute -right-2 -top-4 hidden h-20 w-20 rotate-6 flex-col items-center justify-center rounded-full border border-olive bg-ivory text-center text-[0.5rem] font-semibold uppercase leading-relaxed tracking-[0.14em] text-forest shadow-sm sm:flex">
            <span>Schelling-</span>
            <span>woude</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlaceBand() {
  return (
    <section aria-label="De Schellingwouderdijk" className="relative h-[230px] overflow-hidden md:h-[330px]">
      <Image
        src="/images/schellingwouderdijk.jpg"
        alt="Panorama van de Schellingwouderdijk met dijkhuisjes, vaartuigen en uitzicht over het water"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-forest/25" aria-hidden="true" />
      <div className="page-shell relative flex h-full items-end pb-7 md:pb-10">
        <div className="max-w-lg rounded-sm bg-ivory/95 px-5 py-4 md:px-7 md:py-5">
          <p className="eyebrow">Care rooted in place</p>
          <p className="mt-2 font-serif text-xl leading-snug text-forest-deep md:text-2xl">
            Tussen het IJ en de Waterlandse dorpen — midden in het dorp Schellingwoude.
          </p>
          <p className="mt-2 text-[0.8125rem] text-muted">Foto: Huisartsenpraktijk Schellingwoude</p>
        </div>
      </div>
    </section>
  );
}

function PracticeStory() {
  return (
    <section className="section-space bg-ivory">
      <div className="page-shell grid gap-10 lg:grid-cols-5 lg:gap-16">
        <Reveal className="lg:col-span-2">
          <p className="eyebrow">Over ons</p>
          <h2 className="display display-md mt-5 text-balance">
            Een vertrouwd gezicht aan de <span className="italic-accent">dijk.</span>
          </h2>
          <div className="mt-8 flex items-center gap-4 text-sm text-muted">
            <span className="h-px w-10 bg-terracotta" aria-hidden="true" />
            Sinds 1993 op deze plek
          </div>
        </Reveal>
        <Reveal className="body-copy lg:col-span-3" delay={80}>
          <p className="lead !mt-0 !text-ink">
            Onze praktijk ligt waar het dorp ophoudt en het landschap begint. Aan de ene kant het
            tuindorp Nieuwendam en de drukte van Amsterdam, aan de andere kant Durgerdam, Ransdorp,
            Holysloot en Zunderdorp. Daartussen: de dijk, het water en de bomen.
          </p>
          <p>
            Dat maakt de zorg hier bijzonder. We kennen onze patiënten, de buurt en de verhalen die
            erbij horen. U kunt rekenen op goede zorg en uitstekende service — met de rust om echt te
            luisteren en de ruimte om samen te kijken wat nodig is.
          </p>
          <blockquote className="my-9 border-l-2 border-terracotta pl-5 font-serif text-xl italic leading-relaxed text-forest md:text-2xl">
            “’t IJ lag zoo stil, zoo blauwgrijs en dacht met enkele lange rimpels stil na over het
            jaar dat ten einde ging.”
            <cite className="mt-3 block font-sans text-xs not-italic tracking-wide text-muted">
              Nescio, over Schellingwoude
            </cite>
          </blockquote>
          <Link href="/over-ons" className="arrow-link">
            Lees onze geschiedenis <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-sand py-16 md:py-24">
      <div className="page-shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">Zorgaanbod</p>
            <h2 className="display display-md mt-5 text-balance">
              Zorg die past bij uw <span className="italic-accent">leven.</span>
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Van een afspraak op het spreekuur tot begeleiding bij chronische klachten of een reis:
              u bent bij ons op de juiste plek.
            </p>
            <Link href="/zorgaanbod" className="arrow-link mt-4">
              Het hele zorgaanbod <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 border-b border-olive/40">
          {services.slice(0, 5).map((service) => (
            <Link
              key={service.number}
              href={service.href}
              className="group -mx-3 grid gap-2 rounded-sm border-t border-olive/40 px-3 py-6 transition-colors hover:bg-white/45 md:grid-cols-[3rem_1fr_1.1fr_2rem] md:items-baseline md:gap-6 md:py-7"
            >
              <span className="font-serif text-sm text-terracotta-deep">{service.number}</span>
              <h3 className="font-serif text-[1.6rem] leading-tight text-forest-deep transition-colors group-hover:text-terracotta-deep md:text-[1.75rem]">
                {service.title}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-muted">{service.summary}</p>
              <ArrowUpRight
                size={18}
                className="justify-self-end self-center text-olive transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta-deep"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-8 md:grid-cols-[1fr_0.9fr]">
          <div className="soft-image aspect-[16/9] md:aspect-[16/10]">
            <Image
              src="/images/dike-practice-entrance.jpg"
              alt="De groene ingang van de huisartsenpraktijk aan de Schellingwouderdijk"
              width={960}
              height={330}
              className="h-full w-full object-cover"
              sizes="(max-width: 768px) 90vw, 45vw"
            />
          </div>
          <div>
            <p className="eyebrow">Samen in het pand</p>
            <p className="mt-3 font-serif text-2xl leading-snug text-forest-deep md:text-3xl">
              GOED Fysiotherapie werkt naast ons in hetzelfde gebouw.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Door de goede samenwerking kunt u voor fysiotherapie en fysiofitness eenvoudig bij ons
              in de buurt terecht.
            </p>
            <a
              href={EXTERNAL.physiotherapy}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link mt-5"
            >
              Bekijk GOED Fysiotherapie <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only">(externe site)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="section-space bg-ivory">
      <div className="page-shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Ons team</p>
            <h2 className="display display-md mt-5 text-balance">
              De mensen achter de <span className="italic-accent">praktijk.</span>
            </h2>
          </div>
          <Link href="/ons-team" className="arrow-link">
            Maak kennis met het team <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {team.map((person, index) => (
            <Reveal key={person.name} delay={index * 70}>
              <div className="arch-image aspect-[4/5] w-full bg-sand">
                <Image
                  src={person.image}
                  alt={`Portret van ${person.name}`}
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover [filter:saturate(0.55)]"
                  loading="eager"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                />
              </div>
              <div className="mt-5">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-olive">
                  {person.role}
                </p>
                <h3 className="mt-2 font-serif text-[1.5rem] leading-tight text-forest-deep">
                  {person.name}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                  {person.availability}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PracticalSection() {
  const facts = [
    { label: "Openingstijden", value: "Maandag t/m vrijdag · 08:00–17:00 uur" },
    { label: "Afspraak", value: "Telefonisch of aan de balie — niet online" },
    { label: "Herhaalrecepten", value: `${CONTACT.prescriptions} · vóór 10:00 uur inspreken` },
    { label: "Uitslagen", value: "Bel bij voorkeur tussen 08:00 en 11:00 uur" },
    { label: "Visites", value: "Telefonisch aanvragen tussen 08:00 en 11:00 uur" },
  ];

  return (
    <section className="bg-sage-light py-16 md:py-24">
      <div className="page-shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Praktische informatie</p>
          <h2 className="display display-md mt-5 text-balance">Goed om te <span className="italic-accent">weten.</span></h2>
          <p className="lead mt-6 max-w-lg">
            Hier vindt u in één oogopslag hoe de praktijk werkt. Meer uitleg staat op de pagina
            praktische informatie.
          </p>
          <Link href="/praktische-informatie" className="arrow-link mt-6">
            Alle praktische informatie <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={80}>
          <dl className="border-b border-olive/40">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 border-t border-olive/40 py-[1.1rem] sm:grid-cols-[10.5rem_1fr] sm:gap-5"
              >
                <dt className="text-[0.9375rem] font-semibold text-forest">{fact.label}</dt>
                <dd className="text-[0.9375rem] leading-relaxed text-muted">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-4 rounded-sm bg-forest p-5 text-ivory">
            <Phone size={18} className="text-terracotta-soft" aria-hidden="true" />
            <div className="mr-auto">
              <p className="text-xs text-sage-light">Direct contact</p>
              <a href={CONTACT.phoneHref} className="font-serif text-xl hover:text-terracotta-soft">
                {CONTACT.phone}
              </a>
            </div>
            <a
              href={EXTERNAL.portal}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light !min-h-[2.5rem] !px-4 !text-xs"
            >
              Patiëntenomgeving ↗<span className="sr-only"> (externe site)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RegistrationPanel() {
  return (
    <section className="section-space bg-ivory">
      <div className="page-shell">
        <Reveal>
          <div className="grid gap-10 rounded-sm border border-sage bg-sand px-6 py-10 md:px-12 md:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="eyebrow">Nieuwe patiënten</p>
              <h2 className="display display-md mt-5 text-balance">
                Nieuw in de <span className="italic-accent">buurt?</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">
                Wij verwelkomen nieuwe patiënten uit een beperkt gebied. Neem eerst telefonisch
                contact met ons op; daarna helpt onze assistente u verder met het inschrijfformulier.
              </p>
              <Link href="/nieuwe-patienten" className="btn btn-dark mt-7">
                Bekijk voorwaarden <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-sm border border-sage/80 bg-ivory/70 p-6 md:p-8">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-olive">
                Postcodes
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["1022*", "1023", "1024", "1026", "1027", "1028"].map((code) => (
                  <span key={code} className="tag">
                    {code}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted">
                * Alleen Elzenhagen-Noord en Jeugdland. Controleer de actuele voorwaarden vóór
                inschrijving.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function NewsSection() {
  return (
    <section className="bg-sand py-16 md:py-24">
      <div className="page-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Actueel</p>
            <h2 className="display display-md mt-5">Uit de praktijk.</h2>
          </div>
          <Link href="/nieuws" className="arrow-link">
            Al het nieuws <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-11 grid gap-8 md:grid-cols-2">
          {currentNews.slice(0, 2).map((article, index) => (
            <Reveal key={article.slug} delay={index * 70}>
              <Link href={`/nieuws/${article.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-sage-light">
                  {article.image ? (
                    <Image
                      src={article.image}
                      alt={`Beeld bij het artikel ${article.title}`}
                      fill
                      className="object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="eager"
                      sizes="(max-width: 768px) 90vw, 45vw"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between bg-sage-light/70 p-6">
                      <span className="font-serif text-3xl italic leading-tight text-forest">
                        Care rooted in place.
                      </span>
                      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-olive">
                        Uit de praktijk
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs text-muted">
                  <span>{article.dateLabel}</span>
                  <span className="h-px w-6 bg-olive" aria-hidden="true" />
                  <span>{article.category}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl text-forest-deep transition-colors group-hover:text-terracotta md:text-3xl">
                  {article.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{article.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="section-space bg-ivory">
      <div className="page-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Contact & route</p>
          <h2 className="display display-md mt-5 text-balance">Kom langs aan de <span className="italic-accent">dijk.</span></h2>
          <p className="lead mt-6 max-w-lg">
            U vindt ons in Schellingwoude, op de rand van Amsterdam-Noord en Waterland. Parkeren kan
            op het terrein naast de praktijk.
          </p>

          <div className="mt-8 space-y-5 text-sm">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
              <span>
                {CONTACT.addressLines[0]}
                <br />
                {CONTACT.addressLines[1]}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-terracotta" aria-hidden="true" />
              <a href={CONTACT.phoneHref} className="font-semibold text-forest hover:text-terracotta">
                {CONTACT.phone}
              </a>
            </p>
            <p className="flex items-start gap-3 break-all">
              <Mail size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
              <a href={`mailto:${CONTACT.email}`} className="text-forest hover:text-terracotta">
                {CONTACT.email}
              </a>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact-route" className="btn btn-dark">
              Bekijk route & parkeren <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href={CONTACT.phoneHref} className="btn btn-outline">
              <Phone size={15} aria-hidden="true" /> Bel ons
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-sage pt-6 text-xs text-muted">
            <span className="flex items-center gap-2">
              <CarFront size={15} className="text-olive" aria-hidden="true" />
              A10 · afslag S115 Schellingwoude
            </span>
            <span>Bus 37 · halte Liergouw</span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <LocationMap />
          <p className="image-caption mt-3">
            Schellingwouderdijk 240, Amsterdam. Volg bij aankomst de groene borden
            ‘Parkeren bezoekers kerk’.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <PlaceBand />
      <PracticeStory />
      <EmergencyNotice />
      <ServicesSection />
      <TeamSection />
      <PracticalSection />
      <RegistrationPanel />
      <NewsSection />
      <ContactSection />
    </>
  );
}
