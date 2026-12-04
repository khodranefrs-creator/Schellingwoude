import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CONTACT } from "@/lib/config";
import { team } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ons team",
  description:
    "Maak kennis met de huisartsen en praktijkondersteuner van onze praktijk in Schellingwoude.",
  alternates: { canonical: "/ons-team" },
};

export default function OnsTeam() {
  return (
    <>
      <PageHero
        eyebrow="Ons team"
        title={
          <>
            Vertrouwde gezichten, <span className="italic-accent">dichtbij.</span>
          </>
        }
        intro="Een kleine praktijk betekent vaste gezichten. U weet bij wie u komt — en wie u aan de telefoon krijgt."
      />

      <section className="section-space bg-ivory">
        <div className="page-shell grid gap-12 lg:grid-cols-3 lg:gap-10">
          {team.map((person, index) => (
            <Reveal key={person.name} delay={index * 80}>
              <div className="arch-image aspect-[4/5] w-full bg-sand">
                <Image
                  src={person.image}
                  alt={`Portret van ${person.name}, ${person.role.toLowerCase()}`}
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover [filter:saturate(0.55)]"
                  loading="eager"
                  sizes="(max-width: 1024px) 90vw, 30vw"
                />
              </div>
              <div className="mt-6 border-t border-sage pt-5">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-olive">
                  {person.role}
                </p>
                <h2 className="mt-2 font-serif text-[1.75rem] leading-tight text-forest-deep">
                  {person.name}
                </h2>
                {person.focus && (
                  <p className="mt-2 text-[0.9375rem] text-muted">
                    Aandachtsgebied: {person.focus}
                  </p>
                )}
                {person.bio && (
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{person.bio}</p>
                )}
                <p className="mt-5 flex items-start gap-2 text-[0.8125rem] leading-relaxed text-forest">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-terracotta" aria-hidden="true" />
                  {person.availability}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sage-light py-16 md:py-24">
        <div className="page-shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Onze manier van werken</p>
            <h2 className="display display-md mt-5 text-balance">
              Ruimte voor een <span className="italic-accent">echt gesprek.</span>
            </h2>
          </Reveal>
          <Reveal className="body-copy" delay={70}>
            <p className="lead !mt-0 !text-ink">
              We kijken naar de hele mens: naar klachten, naar wat iemand beweegt en naar de plek
              waar iemand woont en werkt. Soms is één gesprek genoeg. Soms is er meer tijd nodig om
              patronen te begrijpen en nieuwe stappen te zetten.
            </p>
            <p>
              U kunt bij ons terecht voor algemene huisartsenzorg, voor chronische zorg en voor
              psychische klachten. Twijfelt u waar u het beste terechtkunt? Bel de praktijk; de
              assistente denkt graag met u mee.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/zorgaanbod" className="btn btn-dark">
                Bekijk het zorgaanbod <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href={CONTACT.phoneHref} className="btn btn-outline">
                Bel de praktijk
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-ivory">
        <div className="page-shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Ook in de buurt</p>
            <h2 className="display display-md mt-5">Samen in het pand.</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              GOED Fysiotherapie en fysiofitness zijn in hetzelfde gebouw gevestigd. Door de goede
              samenwerking schakelen we eenvoudig met elkaar, als u naast huisartsenzorg ook
              beweging of revalidatie nodig heeft.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
