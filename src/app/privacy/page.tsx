import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { EXTERNAL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy & klachten",
  description:
    "Informatie over privacy in onze huisartsenpraktijk en waar u de oorspronkelijke documenten vindt.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "Uw gegevens in de praktijk",
    text: "In de huisartsenpraktijk worden persoonsgegevens verwerkt die nodig zijn om u goed medisch te behandelen en de behandeling financieel af te handelen. Daarnaast kan verwerking nodig zijn bij ernstig gevaar voor uw gezondheid of op grond van een wettelijke verplichting.",
  },
  {
    title: "Plichten van de praktijk",
    text: "Gegevens worden verzameld voor zorgverlening, doelmatig beheer en beleid en ondersteuning van onderzoek, onderwijs en voorlichting. Medewerkers gaan vertrouwelijk met uw gegevens om, de gegevens worden beveiligd en niet langer bewaard dan nodig is. Voor medische gegevens geldt in beginsel een bewaartermijn van vijftien jaar na de laatste behandeling.",
  },
  {
    title: "Uw rechten",
    text: "U heeft recht op informatie over de verwerking van uw gegevens, op inzage en een afschrift, op correctie of verwijdering waar dat mogelijk is, en er in bepaalde gevallen bezwaar tegen te maken. U kunt uw rechten mondeling of met een aanvraagformulier kenbaar maken aan de praktijk.",
  },
  {
    title: "Uitwisseling met anderen",
    text: "Gegevens kunnen worden uitgewisseld met andere zorgverleners, zoals uw apotheek of een medisch specialist, en met de huisartsenpost wanneer u daar bent geweest. Voor het Landelijk Schakelpunt (LSP) is uw toestemming nodig.",
  },
  {
    title: "Overdracht van uw dossier",
    text: "Als u een nieuwe huisarts kiest, draagt uw oude huisarts uw dossier in beginsel binnen een maand over. U heeft altijd recht op inzage en op een kopie van uw dossier.",
  },
];

export default function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title={
          <>
            Zorgvuldig met uw <span className="italic-accent">gegevens.</span>
          </>
        }
        intro="Hieronder vindt u een samenvatting van het privacyreglement zoals dat op de website van de praktijk staat. Voor de volledige, oorspronkelijke tekst verwijzen wij u naar de officiële website."
      />

      <section className="section-space bg-ivory">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <div className="rounded-sm border border-sage bg-sand/50 p-7">
              <ShieldCheck size={24} className="text-terracotta" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-2xl text-forest-deep">Officiële documenten</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Deze samenvatting vervangt het oorspronkelijke reglement niet. Raadpleeg altijd de
                officiële bron.
              </p>
              <div className="mt-6 space-y-5">
                <a
                  href={EXTERNAL.privacyOriginal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 text-sm font-semibold text-forest hover:text-terracotta"
                >
                  <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                  Volledig privacybeleid (externe site)
                </a>
                <a
                  href={EXTERNAL.complaintPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 text-sm font-semibold text-forest hover:text-terracotta"
                >
                  <FileText size={17} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                  Klachtenregeling (pdf, externe site)
                </a>
                <a
                  href={EXTERNAL.skge}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 text-sm font-semibold text-forest hover:text-terracotta"
                >
                  <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                  Stichting Klachten & Geschillen Eerstelijnszorg
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="border-b border-olive/40">
              {sections.map((section) => (
                <div key={section.title} className="border-t border-olive/40 py-6">
                  <h3 className="font-serif text-xl text-forest-deep md:text-2xl">{section.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{section.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Vragen of klachten over de omgang met uw gegevens? Neem dit dan op met uw huisarts; hij
              of zij gaat hier graag met u over in gesprek.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sage-light py-14 md:py-20">
        <div className="page-shell max-w-3xl">
          <p className="eyebrow">Over deze website</p>
          <h2 className="display display-md mt-5">Conceptontwerp</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Deze website is een onafhankelijk ontwerpconcept en niet de officiële website van de
            praktijk. Er worden geen patiëntgegevens verzameld, er zijn geen login-formulieren en er
            is geen analyse- of trackingsoftware toegevoegd. De patiëntenomgeving en andere externe
            diensten behoren tot de praktijk en worden via hun eigen, beveiligde websites geopend.
          </p>
          <Link href="/praktische-informatie" className="arrow-link mt-6 text-sm">
            Praktische informatie <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
