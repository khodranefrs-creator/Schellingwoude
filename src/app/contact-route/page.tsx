import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CarFront, Mail, MapPin, Phone, TrainFront } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import LocationMap from "@/components/LocationMap";
import { CONTACT, EXTERNAL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact & route",
  description:
    "Adres, telefoonnummer, e-mailadres en route naar onze huisartsenpraktijk aan de Schellingwouderdijk 240 in Amsterdam.",
  alternates: { canonical: "/contact-route" },
};

export default function ContactRoute() {
  return (
    <>
      <PageHero
        eyebrow="Contact & route"
        title={
          <>
            Vind ons aan de <span className="italic-accent">dijk.</span>
          </>
        }
        intro="Schellingwouderdijk 240, Amsterdam-Noord. Hieronder vindt u alle contactgegevens en de route met auto of openbaar vervoer."
      />

      <section className="section-space bg-ivory">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h2 className="display display-md mt-5">Neem contact op.</h2>
            <address className="mt-8 space-y-6 not-italic text-sm">
              <p className="flex items-start gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                <span className="leading-relaxed">
                  <span className="block font-semibold text-forest-deep">Dokters op de Dijk</span>
                  {CONTACT.addressLines[0]}
                  <br />
                  {CONTACT.addressLines[1]}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone size={19} className="shrink-0 text-terracotta" aria-hidden="true" />
                <a href={CONTACT.phoneHref} className="font-semibold text-forest hover:text-terracotta">
                  {CONTACT.phone}
                </a>
              </p>
              <p className="flex items-start gap-3 break-all">
                <Mail size={19} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="text-forest hover:text-terracotta">
                  {CONTACT.email}
                </a>
              </p>
            </address>

            <div className="mt-8 border-t border-sage pt-6">
              <p className="eyebrow">Openingstijden</p>
              <p className="mt-2 text-sm text-muted">Maandag t/m vrijdag · 08:00–17:00 uur</p>
              <p className="mt-2 text-xs text-muted">
                Telefoonmenu: keuze 1 spoed · keuze 2 gesprek met de assistente · keuze 3
                herhaalrecepten inspreken.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CONTACT.phoneHref} className="btn btn-dark">
                <Phone size={16} aria-hidden="true" /> Bel de praktijk
              </a>
              <Link href="/spoed" className="btn btn-outline">
                Spoedinformatie
              </Link>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <LocationMap />
            <p className="image-caption mt-3">
              De praktijk ligt aan de Schellingwouderdijk, vlakbij de Oranjesluizen.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-16 md:py-24">
        <div className="page-shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <CarFront size={20} className="text-terracotta" aria-hidden="true" />
              <p className="eyebrow">Met de auto</p>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Vanaf de A10 neemt u afslag S115 Schellingwoude. Volg de borden Schellingwoude, ga op
              de rotonde rechtsaf en neem de eerste afslag. Volg daarna de groene borden
              ‘Parkeren bezoekers kerk’.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              De praktijk ligt aan een uitgebreid parkeerterrein met een gereduceerd parkeertarief
              in verband met de naastgelegen sportvelden. Controleer het actuele tarief ter plaatse.
            </p>
          </Reveal>

          <Reveal delay={70}>
            <div className="flex items-center gap-3">
              <TrainFront size={20} className="text-terracotta" aria-hidden="true" />
              <p className="eyebrow">Openbaar vervoer</p>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              U kunt bus 37 nemen. Halte Liergouw ligt ongeveer 800 meter — tien minuten lopen — van
              de praktijk. Volg de groene borden ‘Parkeren bezoekers kerk’.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Voor Landelijk Noord bestaat een vervoersvoorziening op aanvraag. Check de actuele
              mogelijkheden bij de vervoerder.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a
                href={EXTERNAL.gvb}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link"
              >
                GVB ↗<span className="sr-only"> (externe site)</span>
              </a>
              <a
                href={EXTERNAL.plan9292}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link"
              >
                9292 ↗<span className="sr-only"> (externe site)</span>
              </a>
              <a
                href={EXTERNAL.staxi}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link"
              >
                Staxi Mokumflex ↗<span className="sr-only"> (externe site)</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-ivory">
        <div className="page-shell flex flex-wrap items-center justify-between gap-6 rounded-sm border border-sage p-7 md:p-9">
          <div>
            <p className="eyebrow">Nieuwe patiënten</p>
            <p className="mt-3 font-serif text-2xl text-forest-deep md:text-3xl">
              Wij verwelkomen nieuwe patiënten uit een beperkt postcodegebied.
            </p>
          </div>
          <Link href="/nieuwe-patienten" className="btn btn-dark">
            Bekijk de voorwaarden <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
