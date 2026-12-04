import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-space bg-ivory">
      <div className="page-shell max-w-2xl">
        <p className="eyebrow">404 · Pagina niet gevonden</p>
        <h1 className="display display-lg mt-5 text-balance">
          Deze pagina is er <span className="italic-accent">niet.</span>
        </h1>
        <p className="lead mt-6">
          Mogelijk is de link verouderd. Ga terug naar de homepage of bekijk de praktische informatie.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-dark">
            Naar de homepage <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/praktische-informatie" className="btn btn-outline">
            Praktische informatie
          </Link>
        </div>
      </div>
    </section>
  );
}
