import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Archive } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { archivedNews, currentNews } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nieuws",
  description:
    "Actuele berichten en archief van huisartsenpraktijk Schellingwoude, waaronder reisadvies en de komst van onze POH GGZ.",
  alternates: { canonical: "/nieuws" },
};

export default function Nieuws() {
  return (
    <>
      <PageHero
        eyebrow="Nieuws"
        title={
          <>
            Wat er speelt in de <span className="italic-accent">praktijk.</span>
          </>
        }
        intro="Nieuwe initiatieven, praktische berichten en informatie uit de buurt. Oudere berichten vindt u overzichtelijk onder het archief."
      />

      <section className="section-space bg-ivory">
        <div className="page-shell">
          <p className="eyebrow">Actueel</p>
          <h2 className="display display-md mt-4 mb-10">Nieuwste berichten</h2>
          <div className="grid gap-10 md:grid-cols-2">
            {currentNews.map((article, index) => (
              <Reveal key={article.slug} delay={index * 70}>
                <Link href={`/nieuws/${article.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-sand">
                    {article.image ? (
                      <Image
                        src={article.image}
                        alt={`Beeld bij ${article.title}`}
                        fill
                        className="object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="eager"
                        sizes="(max-width: 768px) 90vw, 45vw"
                      />
                    ) : (
                      <div className="flex h-full flex-col justify-between bg-sage-light/70 p-6">
                        <span className="font-serif text-3xl italic leading-tight text-forest">
                          Care rooted in place.
                        </span>
                        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-olive">
                          Uit de praktijk
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="mt-5 text-xs text-muted">{article.dateLabel}</p>
                  <h3 className="mt-2 font-serif text-2xl text-forest-deep transition-colors group-hover:text-terracotta md:text-3xl">
                    {article.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{article.excerpt}</p>
                  <span className="arrow-link mt-5 text-sm">
                    Lees verder <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-16 md:py-24">
        <div className="page-shell">
          <div className="flex items-center gap-3">
            <Archive size={19} className="text-terracotta" aria-hidden="true" />
            <p className="eyebrow">Archief</p>
          </div>
          <h2 className="display display-md mt-4 mb-10">Eerdere berichten</h2>
          <div className="border-b border-olive/40">
            {archivedNews.map((article) => (
              <Link
                key={article.slug}
                href={`/nieuws/${article.slug}`}
                className="group grid gap-2 border-t border-olive/40 py-6 md:grid-cols-[9rem_1fr_1.3fr] md:gap-8"
              >
                <span className="text-xs text-muted">{article.dateLabel}</span>
                <h3 className="font-serif text-xl text-forest-deep transition-colors group-hover:text-terracotta">
                  {article.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{article.excerpt}</p>
              </Link>
            ))}
          </div>
          <p className="image-caption mt-5">
            Berichten in het archief beschrijven gebeurtenissen uit het verleden en zijn niet actueel.
          </p>
        </div>
      </section>
    </>
  );
}
