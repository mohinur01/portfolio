import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: {
    canonical: siteConfig.url
  },
  category: "portfolio",
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: "/og/portfolio-og.svg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} portfolio preview`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/og/portfolio-og.svg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  email: siteConfig.email,
  jobTitle: "Data Science Master's Student and Research Assistant",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fort Collins",
    addressRegion: "CO",
    addressCountry: "US"
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Colorado School of Mines"
  },
  knowsAbout: siteConfig.keywords,
  url: siteConfig.url,
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <a
            href="#main"
            className="focus-ring fixed left-4 top-4 z-50 -translate-y-20 rounded-md bg-ink-950 px-4 py-2 text-sm font-semibold text-white transition focus:translate-y-0 dark:bg-white dark:text-ink-950"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
