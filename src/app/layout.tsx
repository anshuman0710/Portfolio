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
  themeColor: "#080808",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-motion="on"
      className={`${cormorant.variable} ${inter.variable} dark`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=ranade@300,400,500,700&display=swap"
        />
      </head>
      <body className="bg-[#080808] text-[#EAE7E0] font-sans antialiased selection:bg-[#D98564]/30 selection:text-[#EAE7E0]">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
