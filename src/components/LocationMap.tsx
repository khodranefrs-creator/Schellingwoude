import { EXTERNAL } from "@/lib/config";

/**
 * Art-directed schematic location drawing. It is deliberately abstract and
 * labelled as such; the real, verified map is available via the OSM link.
 */
export default function LocationMap() {
  return (
    <div className="relative h-[300px] overflow-hidden rounded-sm border border-sage bg-sage-light md:h-[380px]">
      <svg
        viewBox="0 0 800 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Schematische tekening van de ligging aan de Schellingwouderdijk, nabij het IJ en de Oranjesluizen"
      >
        <rect width="800" height="480" fill="#DDE1D2" />

        {/* Water */}
        <path d="M0 0 H800 V150 C640 190 510 145 370 185 C235 224 115 190 0 228 Z" fill="#B8BEA8" opacity="0.75" />
        <g fill="none" stroke="#7E8464" strokeWidth="1" opacity="0.45">
          <path d="M30 72 C160 52 300 100 430 74 C550 50 670 84 780 62" />
          <path d="M40 110 C170 92 290 132 420 106 C540 82 660 120 770 98" />
          <path d="M20 150 C150 132 280 172 410 146 C530 122 660 158 780 136" />
        </g>

        {/* Green strips and fields */}
        <path d="M0 260 C170 236 300 276 440 250 C580 224 690 252 800 232 L800 300 C650 322 520 292 380 318 C240 344 120 316 0 340 Z" fill="#C9CDB8" opacity="0.7" />
        <path d="M0 370 C180 344 310 386 460 358 C600 332 700 362 800 340" fill="none" stroke="#7E8464" strokeWidth="1" strokeDasharray="4 7" opacity="0.7" />
        <path d="M0 420 C190 396 320 434 470 408 C610 384 700 414 800 392" fill="none" stroke="#7E8464" strokeWidth="1" strokeDasharray="4 7" opacity="0.5" />

        {/* The dike */}
        <path d="M-20 306 C150 278 300 324 450 296 C590 270 700 298 820 276" fill="none" stroke="#3E5443" strokeWidth="3" />
        <path d="M-20 314 C150 286 300 332 450 304 C590 278 700 306 820 284" fill="none" stroke="#3E5443" strokeWidth="1" opacity="0.35" />

        {/* Houses along the dike */}
        <g fill="#F7F5EF" stroke="#3E5443" strokeWidth="1.5">
          <rect x="110" y="278" width="26" height="22" />
          <rect x="155" y="272" width="30" height="26" />
          <rect x="250" y="284" width="24" height="20" />
          <rect x="560" y="270" width="28" height="24" />
          <rect x="610" y="264" width="24" height="26" />
        </g>

        {/* Marker */}
        <circle cx="430" cy="298" r="26" fill="#B96F50" opacity="0.18" />
        <circle cx="430" cy="298" r="8" fill="#B96F50" />
        <circle cx="430" cy="298" r="3" fill="#F7F5EF" />

        {/* Typography */}
        <g fontFamily="Georgia, serif" fill="#3E5443">
          <text x="36" y="100" fontSize="26" fontStyle="italic" opacity="0.8">Het IJ</text>
          <text x="470" y="250" fontSize="15">Oranjesluizen</text>
          <text x="452" y="346" fontSize="15">Schellingwouderdijk 240</text>
          <text x="70" y="400" fontSize="13" opacity="0.7">Schellingwoude</text>
          <text x="650" y="410" fontSize="13" opacity="0.7">Waterland</text>
        </g>
      </svg>

      <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-forest">
        Schematische ligging
      </span>
      <div className="absolute bottom-3 right-3 flex max-w-[calc(100%-1.5rem)] flex-wrap justify-end gap-2">
        <a
          href={EXTERNAL.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-ivory/95 px-3.5 py-2 text-[0.75rem] font-semibold text-forest shadow-md transition-colors hover:bg-white"
        >
          OpenStreetMap ↗<span className="sr-only"> (externe kaartdienst)</span>
        </a>
        <a
          href={EXTERNAL.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-forest px-3.5 py-2 text-[0.75rem] font-semibold text-ivory shadow-md transition-colors hover:bg-forest-deep"
        >
          Google Maps ↗<span className="sr-only"> (externe kaartdienst)</span>
        </a>
      </div>
    </div>
  );
}
