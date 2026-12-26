import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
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
      className={`${cormorant.variable} ${geist.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-[#080808] text-[#EAE7E0] font-sans antialiased selection:bg-[#D98564]/30 selection:text-[#EAE7E0]">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
