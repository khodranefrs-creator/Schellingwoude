"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { PracticalItem } from "@/lib/content";
import { CONTACT, EXTERNAL } from "@/lib/config";

function ItemBody({ item }: { item: PracticalItem }) {
  return (
    <div className="accordion-panel">
      {item.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {item.list && (
        <ul className="mt-3 space-y-1.5">
          {item.list.map((line) => (
            <li key={line} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-terracotta" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      )}
      {item.note && (
        <p className="mt-4 rounded-sm border-l-2 border-terracotta bg-ivory/70 px-4 py-3 text-[0.8125rem] text-forest">
          {item.note}
        </p>
      )}
      {item.title === "Patiëntenomgeving" && (
        <a
          href={EXTERNAL.portal}
          target="_blank"
          rel="noopener noreferrer"
          className="arrow-link mt-4 text-sm"
        >
          Ga naar de patiëntenomgeving ↗<span className="sr-only"> (externe site)</span>
        </a>
      )}
      {item.title === "Klachten" && (
        <a
          href={EXTERNAL.complaintPdf}
          target="_blank"
          rel="noopener noreferrer"
          className="arrow-link mt-4 text-sm"
        >
          Bekijk de klachtenregeling (pdf) ↗<span className="sr-only"> (externe site)</span>
        </a>
      )}
      {item.title === "Buiten openingstijden" && (
        <a href={CONTACT.hapHref} className="arrow-link mt-4 text-sm">
          Bel de huisartsenpost: {CONTACT.hap}
        </a>
      )}
    </div>
  );
}

export default function Accordion({ items }: { items: PracticalItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={open}
                aria-controls={`practical-panel-${index}`}
                id={`practical-trigger-${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span>{item.title}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sage text-olive">
                  {open ? <Minus size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
                </span>
              </button>
            </h3>
            {open && (
              <div
                id={`practical-panel-${index}`}
                role="region"
                aria-labelledby={`practical-trigger-${index}`}
              >
                <ItemBody item={item} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
