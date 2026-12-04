import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";
import { news } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");
  const lastModified = new Date("2026-12-04");

  const pages = [
    { path: "/", priority: 1 },
    { path: "/over-ons", priority: 0.8 },
    { path: "/ons-team", priority: 0.8 },
    { path: "/zorgaanbod", priority: 0.9 },
    { path: "/praktische-informatie", priority: 0.9 },
    { path: "/nieuwe-patienten", priority: 0.8 },
    { path: "/spoed", priority: 0.9 },
    { path: "/contact-route", priority: 0.8 },
    { path: "/nieuws", priority: 0.7 },
    { path: "/privacy", priority: 0.4 },
  ].map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const articles = news.map((article) => ({
    url: `${base}/nieuws/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "yearly" as const,
    priority: article.status === "current" ? 0.6 : 0.3,
  }));

  return [...pages, ...articles];
}
