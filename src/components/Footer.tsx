import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, DEMO_MODE, EXTERNAL, SITE } from "@/lib/config";
import { navigation } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="page-shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-sage/40 font-serif text-xl text-sand"
              >
                D
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl">DOKTERS OP DE DIJK</span>
                <span className="mt-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-sage">
                  {SITE.publishedName}
                </span>
              </span>
            </div>
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-sage-light/90">
              Een kleine praktijk aan de dijk. Persoonlijke zorg, dichtbij huis — tussen de
              drukte van Amsterdam en de rust van Waterland.
            </p>
            <p className="mt-6 font-serif text-xl italic text-terracotta-soft">Care rooted in place.</p>
          </div>

          <div>
            <h2 className="eyebrow !text-sage-light">Navigatie</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-[24px] items-center text-sage-light/90 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow !text-sage-light">Patiënten</h2>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <Link href="/nieuwe-patienten" className="inline-flex min-h-[24px] items-center text-sage-light/90 hover:text-white">
                  Nieuwe patiënten
                </Link>
              </li>
              <li>
                <Link href="/praktische-informatie" className="inline-flex min-h-[24px] items-center text-sage-light/90 hover:text-white">
                  Praktische informatie
                </Link>
              </li>
              <li>
                <a
                  href={EXTERNAL.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[24px] items-center text-sage-light/90 hover:text-white"
                >
                  Patiëntenomgeving <span aria-hidden="true">↗</span>
                  <span className="sr-only">(externe site)</span>
                </a>
              </li>
              <li>
                <Link href="/privacy" className="inline-flex min-h-[24px] items-center text-sage-light/90 hover:text-white">
                  Privacy & klachten
                </Link>
              </li>
              <li>
                <Link href="/spoed" className="inline-flex min-h-[24px] items-center text-sage-light/90 hover:text-white">
                  Spoed
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow !text-sage-light">Bereikbaarheid</h2>
            <address className="mt-6 not-italic text-sm leading-relaxed text-sage-light/90">
              <p className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-terracotta-soft" aria-hidden="true" />
                <span>
                  {CONTACT.addressLines[0]}
                  <br />
                  {CONTACT.addressLines[1]}
                </span>
              </p>
              <p className="mt-4 flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-terracotta-soft" aria-hidden="true" />
                <a href={CONTACT.phoneHref} className="hover:text-white">
                  {CONTACT.phone}
                </a>
              </p>
              <p className="mt-3 flex items-start gap-2.5 break-all">
                <Mail size={16} className="mt-0.5 shrink-0 text-terracotta-soft" aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                  {CONTACT.email}
                </a>
              </p>
            </address>
            <Link
              href="/contact-route"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sand hover:text-white"
            >
              Contact & route <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-sage/25 pt-7 text-[0.8125rem] leading-relaxed text-sage-light/90 md:grid-cols-3 md:items-center">
          <p>Openingstijden: maandag t/m vrijdag, 08:00–17:00 uur</p>
          <p className="md:text-center">
            Buiten kantooruren: huisartsenpost{" "}
            <a href={CONTACT.hapHref} className="text-white underline underline-offset-2 decoration-sage hover:decoration-white">
              {CONTACT.hap}
            </a>
          </p>
          <p className="md:text-right">Levensgevaar: bel altijd 112</p>
        </div>

        {DEMO_MODE && (
          <p className="mt-4 text-[0.75rem] text-sage-light/90">
            Conceptontwerp — niet de officiële website. Consulteer voor actuele informatie altijd de
            officiële website van de praktijk.
          </p>
        )}
      </div>
    </footer>
  );
}
