"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { CONTACT, SITE } from "@/lib/config";
import { navigation } from "@/lib/content";

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group flex items-center gap-3 text-forest-deep"
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-olive/60 font-serif text-lg leading-none text-forest transition-colors group-hover:bg-forest group-hover:text-ivory"
      >
        D
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.15rem] tracking-[0.02em] sm:text-[1.35rem]">
          DOKTERS OP DE DIJK
        </span>
        <span className="mt-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.22em] text-muted sm:text-[0.6rem]">
          {SITE.publishedName}
        </span>
        <span className="sr-only">Naar de homepage</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-50">
      <div className="bg-forest-deep text-ivory">
        <div className="page-shell flex h-9 items-center justify-between gap-4 text-[0.7rem] font-medium tracking-wide">
          <span className="hidden sm:inline">Huisartsenzorg in Schellingwoude · Amsterdam-Noord</span>
          <span className="sm:hidden">Schellingwoude · Amsterdam-Noord</span>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href={CONTACT.phoneHref} className="inline-flex items-center gap-1.5 hover:text-sand">
              <Phone size={12} aria-hidden="true" />
              <span>{CONTACT.phone}</span>
            </a>
            <Link href="/spoed" className="hidden items-center gap-1.5 text-terracotta-soft hover:text-sand sm:inline-flex">
              Spoed: keuze 1
            </Link>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-50 border-b border-sage/60 bg-ivory/95 backdrop-blur-md">
        <div className="page-shell flex h-[4.75rem] items-center justify-between gap-6">
          <Wordmark />

          <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[0.875rem] font-medium transition-colors ${
                    active ? "text-terracotta" : "text-forest hover:text-terracotta"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-0.5 left-0 h-px w-full bg-terracotta" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/nieuwe-patienten" className="btn btn-outline !min-h-[2.75rem] !px-4 !text-[0.8rem]">
              Inschrijven
            </Link>
            <Link href="/contact-route" className="btn btn-dark !min-h-[2.75rem] !px-4 !text-[0.8rem]">
              Contact <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Sluit het menu" : "Open het menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sage text-forest lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Sluit het menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full bg-forest-deep/40 backdrop-blur-sm"
          />
          <div className="relative h-full overflow-y-auto border-b border-sage bg-ivory px-5 pb-10 pt-[7rem] shadow-2xl">
            <nav aria-label="Mobiele navigatie" className="flex flex-col">
              {navigation.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between border-b border-sage/70 py-4 font-serif text-2xl text-forest-deep"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans text-olive">0{index + 1}</span>
                </Link>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <Link href="/nieuwe-patienten" className="btn btn-outline">
                Nieuwe patiënten
              </Link>
              <Link href="/spoed" className="btn btn-dark">
                Spoed & bereikbaarheid
              </Link>
              <a href={CONTACT.phoneHref} className="btn btn-primary">
                <Phone size={16} aria-hidden="true" /> Bel de praktijk
              </a>
            </div>
            <p className="mt-8 text-xs text-muted">
              {CONTACT.addressLines[0]} · {CONTACT.addressLines[1]}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
