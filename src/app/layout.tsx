import type { Metadata } from "next";
import { Navigation } from "@/components/layout/Navigation";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-brunotager.vercel.app"),
  title: "Bruno Tager | Product Designer",
  description: "I design products that help people act, not hesitate.",
  openGraph: {
    title: "Bruno Tager | Product Designer",
    description: "I design products that help people act, not hesitate.",
    url: "https://portfolio-brunotager.vercel.app",
    siteName: "Bruno Tager Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bruno Tager | Product Designer",
    description: "I design products that help people act, not hesitate.",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bruno Tager",
  url: "https://portfolio-brunotager.vercel.app",
  jobTitle: "Product Designer",
  description:
    "AI-native UX/UI designer with 16 years of experience. I design products that help people act, not hesitate.",
  sameAs: ["https://www.linkedin.com/in/brunotager"],
  knowsAbout: [
    "Product Design",
    "UX/UI Design",
    "Human-Centered Design",
    "User Research",
    "Systems Thinking",
    "Behavioral Design",
    "Information Architecture",
    "WCAG & 508 Compliance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth">
      <body className="antialiased min-h-screen pt-[88px]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-6 focus:z-[100] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-brand-accent focus:text-brand-text focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-accent-dark focus:ring-offset-2 focus:ring-offset-brand-bg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navigation />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

