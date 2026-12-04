import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CONTACT, DEMO_MODE, EXTERNAL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Nieuwe patiënten",
  description:
    "Informatie over inschrijving bij onze huisartsenpraktijk: postcodes, het inschrijfformulier en de stappen die u neemt.",
  alternates: { canonical: "/nieuwe-patienten" },
};

const steps = [
  {
    number: "01",
    title: "Bel ons eerst",
    text: `Neem telefonisch contact op met de praktijk via ${CONTACT.phone}. Zo kunnen we samen bekijken of u in aanmerking komt en uw vragen beantwoorden.`,
  },
  {
    number: "02",
    title: "Open het inschrijfformulier",
    text: "Download het officiële pdf-document van de praktijk. Vul voor elk familielid een afzonderlijk formulier in.",
  },
  {
    number: "03",
    title: "Print en onderteken",
    text: "Print het formulier, vul datum en handtekening in en neem het mee naar de praktijk.",
  },
  {
    number: "04",
    title: "Kom langs",
    text: "Neem het formulier, uw identiteitsbewijs en uw verzekeringspas mee. Onze assistente helpt u verder.",
  },
];

export default function NieuwePatienten() {
  return (
    <>
      <PageHero
        eyebrow="Nieuwe patiënten"
        title={
          <>
            Welkom in de <span className="italic-accent">buurt.</span>
          </>
        }
        intro="Wij verwelkomen uitsluitend nieuwe patiënten met de postcodes hieronder. Lees eerst de voorwaarden en bel de praktijk voordat u zich inschrijft."
      >
        <div className="flex flex-wrap gap-3">
          <a href={CONTACT.phoneHref} className="btn btn-dark">
            <Phone size={16} aria-hidden="true" /> Bel de praktijk
          </a>
          <a href={EXTERNAL.registrationPdf} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <FileText size={16} aria-hidden="true" /> Inschrijfformulier (pdf) ↗
            <span className="sr-only">(externe site)</span>
          </a>
        </div>
      </PageHero>

      <section className="section-space bg-ivory">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Postcodegebied</p>
            <h2 className="display display-md mt-5 text-balance">Waar woont u?</h2>
            <div className="mt-7 flex flex-wrap gap-2">
              {["1022*", "1023", "1024", "1026", "1027", "1028"].map((code) => (
                <span key={code} className="tag !px-4 !py-2 !text-sm">
                  {code}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              * Voor 1022 geldt een beperking: alleen Elzenhagen-Noord en Jeugdland komen in
              aanmerking.
            </p>
            <p className="mt-5 rounded-sm border-l-2 border-terracotta bg-sand/60 px-4 py-3 text-xs leading-relaxed text-forest">
              Deze voorwaarden zijn afkomstig van de bestaande website van de praktijk. Controleer
              bij telefonisch contact of ze nog actueel zijn.
            </p>
          </Reveal>

          <Reveal delay={70}>
            <p className="eyebrow">Inschrijven</p>
            <h2 className="display display-md mt-5 mb-9">Zo regelt u het.</h2>
            <div className="border-b border-olive/40">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="grid gap-2 border-t border-olive/40 py-6 sm:grid-cols-[3rem_1fr_1.3fr] sm:gap-6"
                >
                  <span className="font-serif text-lg text-terracotta">{step.number}</span>
                  <h3 className="font-serif text-xl text-forest-deep">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              ))}
            </div>
            {DEMO_MODE && (
              <p className="mt-6 text-xs text-muted">
                Dit is een conceptontwerp. Er is bewust geen online formulier waarmee patiëntgegevens
                worden verzameld; gebruik altijd het officiële pdf-document van de praktijk.
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <section aria-label="Schellingwoudeburg" className="relative h-[200px] overflow-hidden md:h-[300px]">
        <Image
          src="/images/schellingwoudeburg.jpg"
          alt="Schellingwoudeburg aan de Zuiderzeeweg bij Schellingwoude"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest/25" aria-hidden="true" />
      </section>

      <section className="section-space bg-sand">
        <div className="page-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Uitschrijven</p>
            <h2 className="display display-md mt-5">Verhuist u?</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Geef een verhuizing telefonisch door aan ons. U geeft persoonlijk toestemming om uw
              medisch dossier met uw nieuwe huisarts te delen. Als er nog een papieren dossier bij
              ons aanwezig is, laten wij het u weten; u kunt het dan bij ons ophalen.
            </p>
            <a href={CONTACT.phoneHref} className="btn btn-dark mt-7">
              <Phone size={16} aria-hidden="true" /> {CONTACT.phone}
            </a>
          </Reveal>

          <Reveal delay={70} className="rounded-sm border border-sage bg-ivory/70 p-6 md:p-8">
            <p className="eyebrow">Officiële documenten</p>
            <ul className="mt-5 space-y-5">
              <li className="flex gap-3">
                <FileText size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <a
                    href={EXTERNAL.registrationPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-forest hover:text-terracotta"
                  >
                    Inschrijfformulier (pdf) ↗
                  </a>
                  <p className="mt-1 text-xs text-muted">Officieel document van de praktijk.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <a
                    href={EXTERNAL.privacyOriginal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-forest hover:text-terracotta"
                  >
                    Oorspronkelijke website ↗
                  </a>
                  <p className="mt-1 text-xs text-muted">
                    Controleer hier altijd de meest actuele informatie.
                  </p>
                </div>
              </li>
            </ul>
            <Link href="/praktische-informatie" className="arrow-link mt-8 text-sm">
              Praktische informatie <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
