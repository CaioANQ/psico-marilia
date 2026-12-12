import type { Metadata } from "next";
import { Fraunces, Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/site";
import { siteJsonLd } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Psicóloga em São Paulo (Ipiranga) e Online | Marília Santos",
    template: "%s · Marília Santos Psicóloga",
  },
  description:
    "Psicóloga no Ipiranga, São Paulo, e online para todo o Brasil. Terapia individual, de casal e para dependência emocional com Marília Santos, CRP 06/110313.",
  applicationName: "Marília Santos · Psicóloga",
  authors: [{ name: "Marília Santos", url: site.url }],
  creator: "Marília Santos",
  category: "health",
  keywords: [
    "psicóloga",
    "psicólogo Ipiranga",
    "psicóloga Ipiranga",
    "psicóloga São Paulo",
    "psicóloga online",
    "terapia online",
    "terapia de casal",
    "terapia de casal Ipiranga",
    "terapia para relacionamentos",
    "psicoterapia",
    "dependência emocional",
    "psicóloga dependência emocional",
    "psicóloga Sacomã",
    "psicóloga Vila Mariana",
    "grupos terapêuticos",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Marília Santos · Psicóloga",
    title: "Psicóloga em São Paulo (Ipiranga) e Online · Marília Santos",
    description:
      "Psicoterapia para relações mais conscientes e saudáveis. Presencial no Ipiranga (SP) e online para todo o Brasil — CRP 06/110313.",
    images: [
      {
        url: "/images/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Marília Santos, psicóloga clínica, em frente ao Museu do Ipiranga",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Psicóloga em São Paulo (Ipiranga) e Online | Marília Santos",
    description:
      "Terapia individual, terapia de casal e grupos terapêuticos — presencial no Ipiranga (SP) e online.",
    images: ["/images/og-home.jpg"],
  },
  verification: {
    google: site.verificacao.google || undefined,
    other: site.verificacao.bing
      ? { "msvalidate.01": site.verificacao.bing }
      : undefined,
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${figtree.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
