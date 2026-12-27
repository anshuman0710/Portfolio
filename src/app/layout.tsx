import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Anshuman Mishra - Software Developer & Backend Developer",
  description:
    "Portfolio of Anshuman Mishra, third-year B.Tech Information Technology student at NIT Jalandhar. Building scalable backend systems, real-time collaborative apps, and Generative AI products.",
  keywords: [
    "Anshuman Mishra",
    "Software Developer",
    "Backend Developer",
    "Generative AI",
    "NIT Jalandhar",
    "CodeSync",
    "Kairo",
    "CineMind",
    "Next.js",
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111110" },
    { media: "(prefers-color-scheme: light)", color: "#F4F7FB" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('portfolio-theme');var m=t==='light'?'light':'dark';document.documentElement.setAttribute('data-theme',m);document.documentElement.style.colorScheme=m;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-motion="on"
      data-theme="dark"
      suppressHydrationWarning
      className={`${cormorant.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-canvas text-ink font-sans antialiased selection:bg-accent-soft selection:text-ink">
        <a href="#about" className="ds-skip-link">
          Skip to content
        </a>
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
