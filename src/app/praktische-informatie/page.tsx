import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";
import { CONTACT, EXTERNAL } from "@/lib/config";
import { practicalItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Praktische informatie",
  description:
    "Openingstijden, afspraken, herhaalrecepten, uitslagen, visites en bereikbaarheid van onze huisartsenpraktijk.",
  alternates: { canonical: "/praktische-informatie" },
};

const hours = [
  { day: "Maandag", time: "08:00 – 17:00" },
  { day: "Dinsdag", time: "08:00 – 17:00" },
  { day: "Woensdag", time: "08:00 – 17:00" },
  { day: "Donderdag", time: "08:00 – 17:00" },
  { day: "Vrijdag", time: "08:00 – 17:00" },
  { day: "Zaterdag & zondag", time: "Gesloten" },
];

export default function PraktischeInformatie() {
  return (
    <>
      <PageHero
        eyebrow="Praktische informatie"
        title={
          <>
            Alles wat u moet <span className="italic-accent">weten.</span>
          </>
        }
        intro="Openingstijden, telefonische bereikbaarheid, herhaalrecepten en de werkwijze van de praktijk — overzichtelijk op één plek."
      />

      <section className="section-space bg-ivory">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">Openingstijden</p>
              <h2 className="display display-md mt-5">Wanneer zijn wij er?</h2>
              <div className="mt-8 border-b border-olive/40">
                {hours.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between gap-4 border-t border-olive/40 py-3.5 text-sm"
                  >
                    <span className="text-forest">{row.day}</span>
                    <span className={row.time === "Gesloten" ? "text-muted" : "font-semibold text-forest-deep"}>
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 flex items-start gap-2.5 text-sm text-muted">
                <Clock3 size={17} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                Voor spoed bent u tijdens kantooruren bereikbaar via het praktijknummer, keuze 1.
              </p>
              <a href={CONTACT.phoneHref} className="btn btn-dark mt-6">
                <Phone size={16} aria-hidden="true" /> {CONTACT.phone}
              </a>
              <Link href="/spoed" className="arrow-link mt-6 flex w-fit">
                Spoed & buiten kantooruren <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal className="mt-10 rounded-sm border border-sage bg-sand p-6">
              <p className="eyebrow">Patiëntenomgeving</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Bekijk uw dossier, maak afspraken, zie uitslagen en bestel herhaalrecepten via de
                beveiligde omgeving van UwZorgOnline.
              </p>
              <a
                href={EXTERNAL.portal}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link mt-4 text-sm"
              >
                Naar de patiëntenomgeving ↗<span className="sr-only"> (externe site)</span>
              </a>
              <p className="mt-4 text-xs text-muted">
                Let op: uw e-mailadres moet bij de praktijk bekend zijn om een account aan te maken.
              </p>
            </Reveal>
          </div>

          <Reveal delay={70}>
            <p className="eyebrow">Veelgestelde onderwerpen</p>
            <h2 className="display display-md mt-5 mb-8">Zo werkt de praktijk.</h2>
            <Accordion items={practicalItems} />
          </Reveal>
        </div>
      </section>

      <section className="bg-sage-light py-14 md:py-20">
        <div className="page-shell flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="eyebrow">Hulp nodig?</p>
            <p className="mt-2 font-serif text-2xl text-forest-deep md:text-3xl">
              Twijfelt u waar u terechtkunt? Bel ons gerust.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={CONTACT.phoneHref} className="btn btn-dark">
              <Phone size={16} aria-hidden="true" /> Bel de praktijk
            </a>
            <Link href="/contact-route" className="btn btn-outline">
              Contact & route <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
