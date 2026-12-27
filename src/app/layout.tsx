import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500"],
  style: ["normal"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["400", "500"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

const SITE_URL = "https://anshumanmishra.me";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Anshuman Mishra - Software Developer & Backend Developer",
    template: "%s | Anshuman Mishra",
  },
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
  authors: [{ name: "Anshuman Mishra", url: SITE_URL }],
  creator: "Anshuman Mishra",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Anshuman Mishra",
    title: "Anshuman Mishra - Software Developer & Backend Developer",
    description:
      "Third-year B.Tech IT student at NIT Jalandhar building scalable backend systems, real-time applications, and Generative AI products.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Anshuman Mishra - Software Developer & Backend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anshuman Mishra - Software Developer & Backend Developer",
    description:
      "Third-year B.Tech IT student at NIT Jalandhar building scalable backend systems, real-time applications, and Generative AI products.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111110" },
    { media: "(prefers-color-scheme: light)", color: "#F4F7FB" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('portfolio-theme');var m=t==='light'?'light':'dark';document.documentElement.setAttribute('data-theme',m);document.documentElement.style.colorScheme=m;}catch(e){}})();`;

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anshuman Mishra",
  url: SITE_URL,
  email: "mailto:mishra123anshuman@gmail.com",
  jobTitle: "Software Developer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Dr. B R Ambedkar National Institute of Technology, Jalandhar",
  },
  sameAs: [
    "https://github.com/anshuman0710",
    "https://linkedin.com/in/anshuman-mishra-33271a335",
    "https://leetcode.com/u/anshuman_0711/",
  ],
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${cormorant.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="bg-canvas text-ink font-sans antialiased selection:bg-accent-soft selection:text-ink">
        <a href="#main-content" className="ds-skip-link">
          Skip to content
        </a>
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
