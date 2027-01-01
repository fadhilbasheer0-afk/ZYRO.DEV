import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Fadhil Basheer",
      alternateName: "ZYRO.DEV",
      url: "https://zyro-dev-5kyk.vercel.app",
      email: "mailto:fadhilbasheer0@gmail.com",
      jobTitle: "Creative Developer & Full-Stack Engineer",
      sameAs: ["https://github.com/fadhilbasheer0-afk"],
    },
    {
      "@type": "WebSite",
      name: "ZYRO.DEV — Fadhil Basheer",
      url: "https://zyro-dev-5kyk.vercel.app",
      description:
        "Creative Developer and Full-Stack Engineer building websites, SaaS products, mobile apps, and interactive 3D digital experiences.",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://zyro-dev-5kyk.vercel.app"),
  title: "Fadhil Basheer — ZYRO.DEV | Creative Developer & Full-Stack Engineer",
  description:
    "Fadhil Basheer (ZYRO.DEV) — Creative Developer and Full-Stack Engineer building websites, SaaS products, mobile apps, and innovative 3D digital experiences.",
  keywords: [
    "Fadhil Basheer",
    "ZYRO.DEV",
    "Creative Developer",
    "Full-Stack Engineer",
    "SaaS Builder",
    "Next.js",
    "Three.js",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Fadhil Basheer", url: "https://github.com/fadhilbasheer0-afk" }],
  openGraph: {
    title: "Fadhil Basheer — ZYRO.DEV | Creative Developer",
    description:
      "Immersive 3D developer portfolio showcasing multi-tenant SaaS platforms, full-stack systems, mobile apps, and creative web experiences.",
    type: "website",
    locale: "en_US",
    siteName: "ZYRO.DEV",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fadhil Basheer — ZYRO.DEV",
    description:
      "Creative Developer & Full-Stack Engineer building websites, SaaS platforms, and digital products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#050505] text-[#F5F5F5] font-sans antialiased selection:bg-[#4B8DFF]/30 selection:text-white">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
