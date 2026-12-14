import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "700"],
  variable: "--font-mono",
});

const SITE = "https://gaming-planet.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Rui-Jia Meng — Software Engineer, Data Platforms & Game Maker",
    template: "%s — Rui-Jia Meng",
  },
  description:
    "A Montréal-based software engineer building internal applications, AI workflow pipelines, production data platforms, and playable experiments.",
  keywords: ["data engineer", "software engineer", "Montréal", "data platform", "portfolio", "Rui-Jia Meng"],
  authors: [{ name: "Rui-Jia Meng" }],
  creator: "Rui-Jia Meng",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Rui-Jia Meng",
    title: "Rui-Jia Meng — Turning chaos into signal",
    description: "Data platforms, software systems, automation, and playable experiments.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Rui-Jia Meng — engineer, artist, game maker" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rui-Jia Meng — Turning chaos into signal",
    description: "Data platforms, software systems, automation, and playable experiments.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050706",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rui-Jia Meng",
  jobTitle: "Software Engineer",
  email: "mailto:ruijiameng123@gmail.com",
  url: SITE,
  address: { "@type": "PostalAddress", addressLocality: "Montréal", addressCountry: "CA" },
  knowsLanguage: ["en", "fr", "zh"],
  sameAs: [
    "https://www.linkedin.com/in/rui-jia-meng-347088239/",
    "https://ruijiameng123.wixsite.com/website",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skipLink" href="#intro">Skip to content</a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
