import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  imageCredit,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-sage/60 bg-ivory">
      <div className="page-shell pb-14 pt-12 md:pb-20 md:pt-16">
        <nav aria-label="Kruimelpad" className="flex items-center gap-1.5 text-xs text-muted">
          <Link href="/" className="hover:text-terracotta">
            Home
          </Link>
          <ChevronRight size={12} aria-hidden="true" />
          <span aria-current="page">{eyebrow}</span>
        </nav>

        <div className={`mt-9 grid gap-10 ${image ? "lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16" : ""}`}>
          <div className={image ? "lg:pt-6" : ""}>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display display-lg mt-5 max-w-[32rem] text-balance">{title}</h1>
            {intro && <div className="lead mt-6 max-w-2xl">{intro}</div>}
            {children && <div className="mt-7">{children}</div>}
          </div>

          {image && (
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="arch-image aspect-[4/5] w-full bg-sand">
                <Image
                  src={image}
                  alt={imageAlt ?? ""}
                  width={1200}
                  height={1500}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-5 -left-3 hidden rounded-sm bg-sand px-4 py-3 text-xs text-forest sm:block">
                {imageCredit}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
