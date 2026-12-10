import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PERSONAL_BRAND } from "@/data/portfolio";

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
    "Personal portfolio of Charan Teja Kolli — Full-Stack AI Engineer & Digital Marketer building digital products, SaaS platforms, AI workflows, and growth systems.",
  keywords: [
    "Charan Teja Kolli",
    "Full-Stack AI Engineer & Digital Marketer",
    "Software Development",
    "AI Integration",
    "SaaS Product Development",
    "React",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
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
      "Full-Stack AI Engineer & Digital Marketer building digital products, SaaS platforms, AI workflows, and growth systems.",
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
      "Full-Stack AI Engineer & Digital Marketer building digital products, SaaS platforms, and growth systems.",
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
      className={`dark ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#fafafa] text-zinc-900 selection:bg-emerald-500 selection:text-white dark:bg-[#09090b] dark:text-[#fafafa] dark:selection:text-[#09090b]">
        {children}
      </body>
    </html>
  );
}
