import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, ArrowRight, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import EmergencyNotice from "@/components/EmergencyNotice";
import Reveal from "@/components/Reveal";
import { CONTACT, EXTERNAL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Spoed",
  description:
    "Bij spoed belt u de praktijk (keuze 1). Buiten kantooruren: huisartsenpost 088 003 06 00. Levensgevaar: 112.",
  alternates: { canonical: "/spoed" },
};

export default function Spoed() {
  return (
    <>
      <PageHero
        eyebrow="Spoed"
        title={
          <>
            Waar belt u <span className="italic-accent">naartoe?</span>
          </>
        }
        intro="Op deze pagina ziet u in één oogopslag wie u belt bij dringende klachten, buiten kantooruren en bij levensgevaar."
      />

      <EmergencyNotice full />

      <section className="section-space bg-ivory">
        <div className="page-shell grid gap-10 lg:grid-cols-3 lg:gap-12">
          <Reveal className="rounded-sm border border-sage bg-sand/50 p-7">
            <p className="eyebrow">Tijdens kantooruren</p>
            <h2 className="mt-4 font-serif text-2xl text-forest-deep">Ma–vr 08:00–17:00</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Bel de praktijk en kies 1 voor spoed. De assistente beoordeelt samen met u wat nodig is.
            </p>
            <a href={CONTACT.phoneHref} className="btn btn-dark mt-6">
              <Phone size={16} aria-hidden="true" /> {CONTACT.phone}
            </a>
          </Reveal>

          <Reveal delay={60} className="rounded-sm border border-sage bg-sand/50 p-7">
            <p className="eyebrow">Buiten kantooruren</p>
            <h2 className="mt-4 font-serif text-2xl text-forest-deep">Avond, nacht, weekend</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              De huisartsenpost is bereikbaar op werkdagen van 17:00 tot 08:00 uur, van vrijdag 17:00
              tot maandag 08:00 uur en op feestdagen van 08:00 tot de volgende dag 08:00 uur.
            </p>
            <a href={CONTACT.hapHref} className="btn btn-dark mt-6">
              <Phone size={16} aria-hidden="true" /> {CONTACT.hap}
            </a>
          </Reveal>

          <Reveal delay={120} className="rounded-sm border border-terracotta/50 bg-terracotta-soft/25 p-7">
            <p className="eyebrow !text-forest-deep">Levensgevaar</p>
            <h2 className="mt-4 font-serif text-2xl text-forest-deep">Bel direct 112</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Bij een levensbedreigende situatie belt u altijd het algemene noodnummer. Wacht niet op
              een reactie van deze website.
            </p>
            <a href="tel:112" className="btn btn-primary mt-6">
              <Phone size={16} aria-hidden="true" /> Bel 112
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-sage-light py-14 md:py-20">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <AlertCircle size={20} className="text-terracotta" aria-hidden="true" />
              <p className="eyebrow">Goed om te weten</p>
            </div>
            <h2 className="display display-md mt-5">Wanneer is er sprake van spoed?</h2>
          </Reveal>
          <Reveal className="body-copy" delay={70}>
            <p className="lead !mt-0 !text-ink">
              Er is sprake van spoed wanneer onderzoek of behandeling niet kan wachten tot het
              volgende spreekuur van uw huisarts.
            </p>
            <p>
              Heeft u geen spoed? Neem dan contact op met de praktijk op de volgende werkdag. Deze
              website kan geen medische hulp bieden en ontvangt geen oproepen — bel altijd
              telefonisch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={EXTERNAL.hap}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Huisartsenpost Amsterdam ↗<span className="sr-only"> (externe site)</span>
              </a>
              <Link href="/praktische-informatie" className="arrow-link">
                Praktische informatie <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
