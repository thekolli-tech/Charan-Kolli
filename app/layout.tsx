import type { Metadata } from "next";
import { Anton, Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PERSONAL_BRAND } from "@/data/portfolio";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://charan-kolli.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PERSONAL_BRAND.name} — ${PERSONAL_BRAND.positioning}`,
    template: `%s | ${PERSONAL_BRAND.name}`,
  },
  description:
    "Storytelling portfolio of Charan Teja Kolli — Entrepreneur, Technology Enthusiast, and Product Builder showcasing Genemax IT Solutions, GSIGN, PaperPuff, and Property Studio.",
  keywords: [
    "Charan Teja Kolli",
    "Entrepreneur",
    "Product Builder",
    "SaaS Product Development",
    "React",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "AI Integration",
    "Digital Marketing",
    "GSIGN",
    "Genemax IT Solutions",
    "PaperPuff",
    "Property Studio",
  ],
  authors: [{ name: PERSONAL_BRAND.name }],
  creator: PERSONAL_BRAND.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: PERSONAL_BRAND.name,
    title: `${PERSONAL_BRAND.name} — ${PERSONAL_BRAND.positioning}`,
    description:
      "Entrepreneur and technology-focused product builder creating digital products, SaaS platforms, AI workflows, and growth systems.",
    images: [
      {
        url: "/projects/gsign-screenshot.png",
        width: 1200,
        height: 630,
        alt: "Charan Teja Kolli Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSONAL_BRAND.name} — ${PERSONAL_BRAND.positioning}`,
    description:
      "Entrepreneur and technology-focused product builder creating digital products, SaaS platforms, and growth systems.",
    images: ["/projects/gsign-screenshot.png"],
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
      className={`${anton.variable} ${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#09090b] text-[#f6f4ef] selection:bg-[#dc2626] selection:text-white">
        {children}
      </body>
    </html>
  );
}
