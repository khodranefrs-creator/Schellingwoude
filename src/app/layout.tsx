import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DemoNotice from "@/components/DemoNotice";
import { SITE } from "@/lib/config";

const dmSans = localFont({
  src: [
    {
      path: "../../public/fonts/dm-sans-latin.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../../public/fonts/instrument-serif-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/instrument-serif-italic-latin.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Huisartsenzorg in Schellingwoude`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: SITE.name,
    title: `${SITE.name} — Huisartsenzorg in Schellingwoude`,
    description: SITE.description,
    images: [{ url: "/images/maartje-ernst.jpg", width: 1000, height: 2165 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Huisartsenzorg in Schellingwoude`,
    description: SITE.description,
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" className={`${dmSans.variable} ${instrumentSerif.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white">
          Direct naar inhoud
        </a>
        <DemoNotice />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
