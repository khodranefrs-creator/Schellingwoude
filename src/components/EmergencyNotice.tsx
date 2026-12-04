import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { CONTACT, EXTERNAL } from "@/lib/config";

export default function EmergencyNotice({ full = false }: { full?: boolean }) {
  return (
    <section
      aria-labelledby="spoed-kop"
      className="relative overflow-hidden bg-forest text-ivory"
    >
      <div className="absolute inset-y-0 left-0 w-1.5 bg-terracotta" aria-hidden="true" />
      <div className={`page-shell ${full ? "py-16 md:py-24" : "py-12 md:py-16"}`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow !text-sage-light">Spoed & buiten kantooruren</p>
            <h2 id="spoed-kop" className="display display-md mt-4 !text-ivory text-balance">
              {full ? (
                <>
                  Hulp nodig buiten de{" "}
                  <span className="italic text-terracotta-soft">openingstijden?</span>
                </>
              ) : (
                <>
                  Dringend? Bel{" "}
                  <span className="italic text-terracotta-soft">eerst de praktijk.</span>
                </>
              )}
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-sage-light/90">
              Tijdens kantooruren bent u voor spoed bereikbaar via het praktijknummer, keuze 1.
              Buiten kantooruren, in het weekend en op feestdagen is de huisartsenpost beschikbaar.
            </p>
            {!full && (
              <Link href="/spoed" className="arrow-link mt-6 !border-sage/60 !text-ivory hover:!text-terracotta-soft">
                Alles over spoed <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-sm border border-sage/30 bg-forest-deep/40 p-5">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-sage-light">
                Spoed overdag · keuze 1
              </p>
              <a
                href={CONTACT.phoneHref}
                className="mt-3 block font-serif text-[2rem] leading-tight text-ivory underline-offset-4 transition-colors hover:text-terracotta-soft hover:underline"
              >
                {CONTACT.phone}
              </a>
              <p className="mt-2 text-[0.8125rem] text-sage-light/90">
                Ma–vr 08:00–17:00 uur · bel de praktijk
              </p>
            </div>
            <div className="rounded-sm border border-sage/30 bg-forest-deep/40 p-5">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-sage-light">
                Buiten kantooruren
              </p>
              <a
                href={CONTACT.hapHref}
                className="mt-3 block font-serif text-[2rem] leading-tight text-ivory underline-offset-4 transition-colors hover:text-terracotta-soft hover:underline"
              >
                {CONTACT.hap}
              </a>
              <p className="mt-2 text-[0.8125rem] text-sage-light/90">
                Avond, nacht, weekend, feestdag · huisartsenpost
              </p>
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-terracotta/50 bg-terracotta/10 p-5">
              <div>
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] !text-sand">
                  Levensgevaar
                </p>
                <p className="mt-1.5 text-[0.9375rem] text-sage-light/90">
                  Bij een levensbedreigende situatie belt u altijd direct 112.
                </p>
              </div>
              <a href="tel:112" className="btn btn-light !min-h-[2.75rem]">
                <Phone size={15} aria-hidden="true" /> Bel 112
              </a>
            </div>
          </div>
        </div>

        {full && (
          <div className="mt-12 grid gap-8 border-t border-sage/25 pt-8 text-sm text-sage-light/90 md:grid-cols-3">
            <div>
              <h3 className="font-semibold text-ivory">Wanneer is er spoed?</h3>
              <p className="mt-2 leading-relaxed">
                Als onderzoek of behandeling niet kan wachten tot het volgende spreekuur van uw
                huisarts.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ivory">Geen spoed?</h3>
              <p className="mt-2 leading-relaxed">
                Bel de praktijk op de volgende werkdag. Buiten kantooruren kunt u ook wachten tot de
                praktijk weer open is.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ivory">Deze website</h3>
              <p className="mt-2 leading-relaxed">
                Deze website biedt geen medische hulp en kan geen oproepen ontvangen. Bel altijd
                telefonisch.
              </p>
              <a
                href={EXTERNAL.hap}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-sand underline underline-offset-2 hover:text-white"
              >
                Huisartsenpost Amsterdam <ArrowUpRight size={13} aria-hidden="true" />
                <span className="sr-only">(externe site)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
