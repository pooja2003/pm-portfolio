import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const SITE_URL = "https://pooja-tumma.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pooja Tumma — Product Engineer to Product Manager",
    template: "%s — Pooja Tumma",
  },
  description:
    "Product engineer with 2+ years shipping enterprise AI and integration systems used by 100k+ concurrent users, moving into product management. Built and shipped StratumAI, a multi-agent orchestration platform, validated with a 58% latency reduction on a 50-query benchmark.",
  keywords: [
    "Pooja Tumma",
    "Product Manager",
    "APM",
    "Associate Product Manager",
    "AI Product Manager",
    "Technical Product Manager",
    "Product Engineer",
    "Salesforce Agentforce",
    "StratumAI",
  ],
  authors: [{ name: "Pooja Tumma", url: SITE_URL }],
  creator: "Pooja Tumma",
  icons: {
    icon: "/icon.svg",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Pooja Tumma — Product Engineer to Product Manager",
    description:
      "Product thinking, technical execution, and AI expertise. From StratumAI's 58% latency reduction to enterprise Salesforce Agentforce deployments serving 100k+ concurrent users.",
    siteName: "Pooja Tumma",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Pooja Tumma — Product Engineer to Product Manager",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pooja Tumma — Product Engineer to Product Manager",
    description:
      "Product thinking, technical execution, and AI expertise. Built and shipped StratumAI, validated with a 58% latency reduction.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-bg text-fg antialiased font-sans selection:bg-accent selection:text-bg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-bg focus:font-medium"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
