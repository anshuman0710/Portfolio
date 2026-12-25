import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Anshuman Mishra — Software Developer & Backend Developer",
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
    { media: "(prefers-color-scheme: dark)", color: "#080808" },
    { media: "(prefers-color-scheme: light)", color: "#F2F6FB" },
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
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=ranade@300,400,500,700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-[#080808] text-[#EAE7E0] font-sans antialiased selection:bg-[#D98564]/30 selection:text-[#EAE7E0]">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
