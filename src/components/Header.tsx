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
      className="group flex shrink-0 items-center gap-2.5 text-forest-deep sm:gap-3"
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-olive/60 font-serif text-lg leading-none text-forest transition-colors duration-200 group-hover:bg-forest group-hover:text-ivory sm:h-11 sm:w-11 sm:text-xl"
      >
        D
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.05rem] tracking-[0.01em] sm:text-[1.3rem] 2xl:text-[1.45rem]">
          DOKTERS OP DE DIJK
        </span>
        <span className="mt-1.5 hidden text-[0.6rem] font-semibold uppercase tracking-[0.19em] text-muted sm:block xl:text-[0.625rem]">
          {SITE.publishedName}
        </span>
        <span className="sr-only">Naar de homepage</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <div className="page-shell flex h-10 items-center justify-between gap-4 text-[0.75rem] font-medium tracking-wide">
          <span className="hidden md:inline">
            Huisartsenpraktijk Schellingwoude · Amsterdam-Noord
          </span>
          <span className="md:hidden">Schellingwoude</span>
          <div className="flex items-center gap-5 md:gap-7">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-sand"
            >
              <Phone size={13} aria-hidden="true" />
              <span>{CONTACT.phone}</span>
            </a>
            <Link
              href="/spoed"
              className="inline-flex items-center gap-1.5 text-terracotta-soft transition-colors hover:text-sand"
            >
              Spoed: keuze 1
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`sticky top-0 z-50 border-b border-sage/60 bg-ivory/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_14px_34px_-30px_rgba(43,58,48,0.7)]" : ""
        }`}
      >
        <div className="page-shell flex h-[4.75rem] items-center justify-between gap-3 sm:gap-8">
          <Wordmark />

          <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-4 whitespace-nowrap xl:flex 2xl:gap-7">
            {navigation.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[0.875rem] transition-colors duration-200 2xl:text-[0.9375rem] ${
                    active
                      ? "font-semibold text-terracotta-deep"
                      : "font-medium text-forest hover:text-terracotta-deep"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-terracotta transition-transform duration-200 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <Link
              href="/nieuwe-patienten"
              className="btn btn-outline !min-h-[2.75rem] !px-4 !text-[0.875rem] 2xl:!px-5"
            >
              Inschrijven
            </Link>
            <Link
              href="/contact-route"
              className="btn btn-dark !min-h-[2.75rem] !px-4 !text-[0.875rem] 2xl:!px-5"
            >
              Contact <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Sluit het menu" : "Open het menu"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sage text-forest transition-colors hover:border-forest hover:bg-forest/5 xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-40 xl:hidden">
          <button
            type="button"
            aria-label="Sluit het menu"
            onClick={() => setOpen(false)}
            className="menu-backdrop absolute inset-0 h-full w-full bg-forest-deep/40 backdrop-blur-sm"
          />
          <div className="menu-panel relative h-full overflow-y-auto border-b border-sage bg-ivory px-5 pb-10 pt-[7.25rem] shadow-2xl sm:px-10">
            <div className="mx-auto grid max-w-4xl gap-10 sm:grid-cols-[1.2fr_0.8fr] sm:gap-16">
              <div>
                <p className="eyebrow mb-4">Navigatie</p>
                <nav aria-label="Mobiele navigatie" className="flex flex-col">
                  {navigation.map((item, index) => {
                    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between border-b border-sage/70 py-4 font-serif text-[1.75rem] transition-colors sm:text-[2rem] ${
                          active ? "text-terracotta-deep" : "text-forest-deep hover:text-terracotta-deep"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-sans text-xs text-olive">0{index + 1}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col">
                <p className="eyebrow mb-4">Direct naar</p>
                <div className="flex flex-col gap-3">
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
                <div className="mt-8 border-t border-sage pt-5 text-sm text-muted">
                  <p className="font-semibold text-forest">{CONTACT.addressLines[0]}</p>
                  <p>{CONTACT.addressLines[1]}</p>
                  <p className="mt-3 text-xs">
                    Ma–vr 08:00–17:00 uur · spoed: keuze 1
                  </p>
                  <p className="mt-2 text-xs">
                    Buiten kantooruren:{" "}
                    <a href={CONTACT.hapHref} className="font-semibold text-forest underline underline-offset-2">
                      {CONTACT.hap}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
