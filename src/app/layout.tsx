import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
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
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${syne.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#050505] text-[#F5F5F5] font-sans antialiased selection:bg-[#4B8DFF]/30 selection:text-white">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
