import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { EXTERNAL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Over ons",
  description:
    "De geschiedenis van onze huisartsenpraktijk en de bijzondere plek aan de Schellingwouderdijk, tussen Amsterdam en Waterland.",
  alternates: { canonical: "/over-ons" },
};

const timeline = [
  {
    year: "14e eeuw",
    title: "Een dorp aan het water",
    text: "Schellingwoude kent een lange geschiedenis en is altijd nauw verbonden geweest met Ransdorp, Holysloot, Zunderdorp, Durgerdam en Uitdam.",
  },
  {
    year: "1921",
    title: "Onderdeel van Amsterdam",
    text: "Het dorp gaat op in de gemeente Amsterdam. De verstedelijking brengt grote infrastructurele werken, zoals de Schellingwouderbrug en de Oranjesluizen.",
  },
  {
    year: "1990",
    title: "Een nieuwe praktijk",
    text: "In oktober wordt de praktijk overgenomen van huisarts C.S.D. de Heer, die haar dertig jaar heeft gevoerd. Maria Duijn en Ed Simons zetten de praktijk voort.",
  },
  {
    year: "1993",
    title: "Aan de Schellingwouderdijk 240",
    text: "De praktijk verhuist van de kelder van het dijkhuis op nummer 243 naar het nieuwgebouwde onderkomen op nummer 240.",
  },
  {
    year: "2008",
    title: "Uitbreiding",
    text: "Het praktijkpand wordt fors uitgebreid met spreek- en behandelkamers en een oefenzaal.",
  },
  {
    year: "2026",
    title: "Een nieuwe fase",
    text: "Per 1 januari zetten Ernst van der Pasch en Maartje Goedhart de praktijk voort. In april komt Inge Bos als praktijkondersteuner GGZ bij het team.",
  },
];

export default function OverOns() {
  return (
    <>
      <PageHero
        eyebrow="Over ons"
        title={
          <>
            Een praktijk van <span className="italic-accent">hier.</span>
          </>
        }
        intro="Onze geschiedenis is verbonden met de dijk, het water en de dorpen eromheen. Kleine schaal, lange relaties en zorg die dichtbij blijft."
        image="/images/haven-schellingwoude.jpg"
        imageAlt="Haven van Schellingwoude met binnenvaartschepen en uitzicht over het IJ"
        imageCredit="Haven van Schellingwoude · foto: Gouwenaar (CC0)"
      />

      <section className="section-space bg-ivory">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">De plek</p>
            <h2 className="display display-md mt-5 text-balance">
              Tussen stad en <span className="italic-accent">land.</span>
            </h2>
          </Reveal>
          <Reveal className="body-copy" delay={70}>
            <p className="lead !mt-0 !text-ink">
              De praktijk ligt aan de Schellingwouderdijk, vlakbij de Oranjesluizen met aan de
              overkant Zeeburgereiland. Aan de ene kant ligt het dichtbebouwde tuindorp Nieuwendam;
              aan de andere kant de Waterlandse dorpen.
            </p>
            <p>
              Het verzorgingsgebied heeft het profiel van verstedelijkt platteland. De praktijkpopulatie
              is divers, passend bij de verscheidenheid van Amsterdam en Waterland. Die mix zie je
              terug in de voordeur: families, mensen die hier al generaties wonen, nieuwkomers en
              mensen die vanaf het water komen.
            </p>
            <p>
              Ondanks alle veranderingen heeft Schellingwoude een deel van haar karakteristieke
              dijkhuisjes en de vergezichten over weilanden en het IJ kunnen behouden. Dat is de
              plek waar wij werken — en waar wij ons graag verbonden voelen.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Panorama van de dijk" className="relative h-[220px] overflow-hidden md:h-[340px]">
        <Image
          src="/images/view-from-oranjesluizen.jpg"
          alt="Uitzicht vanaf de Oranjesluizen richting Schellingwoude"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest/20" aria-hidden="true" />
        <div className="page-shell relative flex h-full items-center">
          <p className="max-w-md font-serif text-2xl leading-snug text-white drop-shadow md:text-3xl">
            “Een moderne huisartsenpraktijk tussen de Oranjesluizen en het IJ.”
          </p>
        </div>
      </section>

      <section className="section-space bg-sand">
        <div className="page-shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Geschiedenis</p>
            <h2 className="display display-md mt-5 text-balance">
              Van dijkhuis tot <span className="italic-accent">praktijkpand.</span>
            </h2>
            <p className="lead mt-6">
              Een beknopte tijdlijn, gebaseerd op de geschiedenispagina van de bestaande website.
            </p>
          </Reveal>

          <div className="mt-12 border-b border-olive/40">
            {timeline.map((event, index) => (
              <Reveal key={event.year} delay={index * 40}>
                <div className="grid gap-2 border-t border-olive/40 py-6 md:grid-cols-[8rem_1fr_1.2fr] md:gap-8">
                  <span className="font-serif text-xl text-terracotta-deep">{event.year}</span>
                  <h3 className="font-serif text-xl text-forest-deep md:text-2xl">{event.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{event.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="image-caption mt-5">
            Historische gegevens zijn afkomstig van de oorspronkelijke website van de praktijk en
            worden hier als geschiedenis gepresenteerd, niet als actuele informatie.
          </p>
        </div>
      </section>

      <section className="section-space bg-ivory">
        <div className="page-shell grid gap-10 md:grid-cols-2 md:items-center">
          <Reveal className="soft-image aspect-[16/10]">
            <Image
              src="/images/oranjesluizen.jpg"
              alt="De Oranjesluizen bij Schellingwoude"
              width={960}
              height={330}
              className="h-full w-full object-cover"
              sizes="(max-width: 768px) 90vw, 45vw"
            />
          </Reveal>
          <Reveal delay={70}>
            <p className="eyebrow">Samenwerken</p>
            <h2 className="display display-md mt-5 text-balance">
              Meer zorg onder één <span className="italic-accent">dak.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              In ons pand is ook fysiotherapie en fysiofitness van GOED Fysiotherapie gevestigd, met
              wie een goede samenwerking bestaat. U hoeft dus niet ver te zoeken voor beweging en
              revalidatie.
            </p>
            <a
              href={EXTERNAL.physiotherapy}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link mt-6"
            >
              Meer over GOED Fysiotherapie <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">(externe site)</span>
            </a>
            <Link href="/ons-team" className="btn btn-dark mt-8">
              Ontmoet ons team <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
