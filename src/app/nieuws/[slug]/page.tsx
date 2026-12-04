import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import Reveal from "@/components/Reveal";
import { getArticle, news } from "@/lib/content";

export function generateStaticParams() {
  return news.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Bericht niet gevonden" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/nieuws/${article.slug}` },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article>
      <header className="border-b border-sage/60 bg-ivory py-14 md:py-20">
        <div className="page-shell max-w-4xl">
          <Link href="/nieuws" className="arrow-link text-sm">
            <ArrowLeft size={15} aria-hidden="true" /> Terug naar nieuws
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="tag">{article.category}</span>
            {article.status === "archived" && (
              <span className="tag !border-terracotta/50 !text-terracotta">Gearchiveerd</span>
            )}
          </div>
          <h1 className="display display-lg mt-6 text-balance">{article.title}</h1>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <CalendarDays size={16} className="text-olive" aria-hidden="true" />
            {article.dateLabel}
          </p>
          {article.status === "archived" && (
            <p className="mt-5 rounded-sm border-l-2 border-terracotta bg-sand/60 px-4 py-3 text-sm text-forest">
              Dit bericht komt uit het archief en beschrijft een gebeurtenis uit het verleden.
            </p>
          )}
        </div>
      </header>

      {article.image && (
        <div className="page-shell -mb-2 pt-10 md:pt-14">
          <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-sand">
            <Image
              src={article.image}
              alt={`Beeld bij het artikel ${article.title}`}
              fill
              className="object-cover object-[50%_30%]"
              sizes="(max-width: 1280px) 90vw, 1200px"
              priority
            />
          </div>
        </div>
      )}

      <div className="section-space bg-ivory">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.35fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Huisartsenpraktijk Schellingwoude</p>
            <p className="mt-3 text-xs text-muted">Schellingwouderdijk 240 · Amsterdam</p>
          </Reveal>
          <Reveal className="body-copy" delay={70}>
            <p className="lead !mt-0 !text-ink">{article.excerpt}</p>
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {article.note && (
              <p className="mt-8 rounded-sm border-l-2 border-terracotta bg-sand/60 px-5 py-4 text-sm text-forest">
                {article.note}
              </p>
            )}
            {article.external && (
              <a
                href={article.external.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark mt-8"
              >
                {article.external.label} <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only">(externe site)</span>
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </article>
  );
}
