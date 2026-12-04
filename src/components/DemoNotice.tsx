"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { DEMO_MODE } from "@/lib/config";

export default function DemoNotice() {
  const [dismissed, setDismissed] = useState(false);

  if (!DEMO_MODE || dismissed) return null;

  return (
    <div
      role="note"
      className="fixed bottom-4 left-4 z-[60] flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-sage/60 bg-sand/95 px-3.5 py-2 text-[0.68rem] font-medium text-forest-deep shadow-lg backdrop-blur"
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" aria-hidden="true" />
      <span>Conceptontwerp — niet de officiële website.</span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Presentatienotitie sluiten"
        className="ml-1 rounded-full p-0.5 hover:bg-forest/10"
      >
        <X size={13} aria-hidden="true" />
      </button>
    </div>
  );
}
