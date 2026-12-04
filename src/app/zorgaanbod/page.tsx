import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CONTACT, EXTERNAL } from "@/lib/config";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Zorgaanbod",
  description:
    "Van huisartsenzorg en chronische zorg tot POH GGZ en reisvaccinaties: bekijk ons zorgaanbod in Schellingwoude.",
  alternates: { canonical: "/zorgaanbod" },
};

export default function Zorgaanbod() {
  return (
    <>
      <PageHero
        eyebrow="Zorgaanbod"
        title={
          <>
            Zorg voor het hele <span className="italic-accent">leven.</span>
          </>
        }
        intro="Wat u nodig heeft, bepalen we samen. Hieronder een overzicht van de zorg die de praktijk biedt. Twijfelt u? Bel ons gerust — de assistente helpt u op weg."
      >
        <div className="flex flex-wrap items-center gap-4">
          <a href={CONTACT.phoneHref} className="btn btn-dark">
            Bel de praktijk
          </a>
          <Link href="/praktische-informatie" className="arrow-link">
            Hoe maak ik een afspraak? <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      <section className="section-space bg-ivory">
        <div className="page-shell">
          <div className="border-b border-olive/40">
            {services.map((service, index) => (
              <Reveal key={service.number} delay={index * 35}>
                <article className="grid gap-3 border-t border-olive/40 py-8 md:grid-cols-[3.5rem_1fr_1.15fr] md:gap-10">
                  <span className="font-serif text-lg text-terracotta">{service.number}</span>
                  <div>
                    <h2 className="font-serif text-2xl text-forest-deep md:text-3xl">{service.title}</h2>
                    <p className="mt-3 text-sm font-medium text-forest">{service.summary}</p>
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-muted">{service.detail}</p>
                    <Link href={service.href} className="arrow-link mt-5 text-sm">
                      {service.cta} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Landschap bij Durgerdam" className="relative h-[200px] overflow-hidden md:h-[300px]">
        <Image
          src="/images/durgerdam-harbour.jpg"
          alt="De dijk en haven van Durgerdam, een van de dorpen in het verzorgingsgebied"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest/25" aria-hidden="true" />
        <div className="page-shell relative flex h-full items-center">
          <p className="max-w-xl font-serif text-xl leading-snug text-white md:text-2xl">
            Onze patiënten komen uit Schellingwoude, Nieuwendam en de Waterlandse dorpen.
          </p>
        </div>
      </section>

      <section className="section-space bg-sand">
        <div className="page-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Verder kijken</p>
            <h2 className="display display-md mt-5 text-balance">
              Betrouwbare informatie, <span className="italic-accent">buiten ons.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
              Voor medische achtergrondinformatie verwijzen wij graag naar Thuisarts en het RIVM. Voor
              reisadviezen kunt u terecht bij de officiële bronnen en bij Travel Doctor.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={EXTERNAL.thuisarts}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Thuisarts.nl ↗<span className="sr-only"> (externe site)</span>
              </a>
              <a
                href={EXTERNAL.travelDoctor}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Travel Doctor ↗<span className="sr-only"> (externe site)</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="rounded-sm border border-sage bg-ivory/70 p-6 md:p-8">
              <p className="eyebrow">Niet meer beschikbaar</p>
              <h3 className="mt-4 font-serif text-2xl text-forest-deep">Scheepvaartkeuring</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                De scheepvaartkeuringen worden in onze praktijk niet meer uitgevoerd. Voor een
                medische keuring voor de scheepvaart verwijzen wij u naar de lijst van keuringsartsen
                van de Inspectie Leefomgeving en Transport.
              </p>
              <a
                href={EXTERNAL.ilt}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link mt-5 text-sm"
              >
                Naar de ILT <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only">(externe site)</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
