import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { DM_Sans } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || site.url;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cognexa | AI Business Solutions",
    template: "%s | Cognexa",
  },
  description:
    "Cognexa builds AI solutions tailored to your business — lead generation, AI agents, chatbots, CRM integration, and automation. If there's a gap, we fill it. AI Business Solutions for South Africa.",
  keywords: [
    "AI business solutions",
    "AI automation South Africa",
    "AI agents",
    "lead generation AI",
    "AI chatbots",
    "CRM integration",
    "sales automation",
    "customer support automation",
    "Cognexa",
  ],
  authors: [{ name: "Cognexa" }],
  creator: "Cognexa",
  publisher: "Cognexa",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Cognexa",
    title: "Cognexa | Empower your business with AI Solutions",
    description:
      "AI solutions tailored to your business — lead generation, AI agents, chatbots, CRMs. If there's a gap, we fill it.",
    url: SITE_URL,
    locale: "en_ZA",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Cognexa — AI Business Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cognexa | Empower your business with AI Solutions",
    description:
      "AI solutions tailored to your business — lead generation, AI agents, chatbots, CRMs. If there's a gap, we fill it.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/icon.png",
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#1c357e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// JSON-LD: Organization + WebSite + FAQPage (answer-engine friendly)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Cognexa",
      legalName: "Cognexa (PTY) Ltd",
      url: SITE_URL,
      email: site.email,
      description:
        "Cognexa is an AI Business Solutions partner that builds custom AI systems — lead generation, AI agents, chatbots, CRM integration, sales and support automation — tailored to each client's business.",
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/og.png`,
      areaServed: { "@type": "Country", name: "South Africa" },
      sameAs: [site.socials.instagram, site.socials.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Cognexa",
      inLanguage: "en-ZA",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What does Cognexa do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cognexa builds custom AI-powered automation systems for businesses - from intelligent WhatsApp chatbots and social media automation to CRM integrations and workflow systems that eliminate manual, repetitive work.",
          },
        },
        {
          "@type": "Question",
          name: "What kinds of businesses do you work with?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We work with SMEs across South Africa looking to automate their customer communication, sales pipelines, and back-office operations - including automotive dealerships, service businesses, and trade companies.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a typical project take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on scope, but most clients see their first automated workflow live within 2–4 weeks. Larger projects with CRM integrations, AI voice agents, or multi-channel automation are delivered in phased rollouts so you get value quickly.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-ZA"
      className={`${GeistSans.variable} ${GeistMono.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Confirm JS before paint so scroll-reveal never hides content for
            no-JS / crawler visits, and never flashes for JS visitors. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
