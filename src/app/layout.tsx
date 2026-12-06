import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SmoothScroll from "@/components/SmoothScroll";
import { profile } from "@/lib/data/profile";

const display = localFont({
  src: [
    { path: "./fonts/inter-tight-latin-wght-normal.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/inter-tight-latin-wght-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-display",
  display: "swap",
});

const instrument = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const title = "Pooja Tumma, Product Manager";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: "%s · Pooja Tumma" },
  description: profile.description,
  keywords: [
    "Pooja Tumma",
    "Product Manager",
    "Associate Product Manager",
    "Technical Product Manager",
    "AI Product Manager",
    "QuillStudio",
    "StratumAI",
    "Salesforce",
    "B2B SaaS",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  icons: { icon: "/icon.svg" },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    title,
    description: profile.headline,
    siteName: profile.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.headline,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f2f2ef",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${instrument.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Runs before paint: skip the intro for returning visitors and for reduced motion.
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement;if(sessionStorage.getItem('pt-intro'))d.setAttribute('data-seen','');if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.setAttribute('data-reduced','')}catch(e){}",
          }}
        />
      </head>
      <body
        className="min-h-dvh flex flex-col bg-paper font-sans text-ink antialiased"
        // Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads.
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
