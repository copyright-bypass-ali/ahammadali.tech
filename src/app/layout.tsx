import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { site } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { ScrollFX } from "@/components/ScrollFX";
import { MotionRoot } from "@/components/MotionRoot";
import { IntroCard } from "@/components/IntroCard";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Ahammad Ali (aLi)" },
  description: site.description,
  applicationName: "Ahammad Ali",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Ahammad Ali",
    "aLi",
    "Ali Bhai",
    "aLi Bhai",
    "Ahammad Ali developer",
    "AI agent developer",
    "AI agent developer Bangladesh",
    "AI automation engineer Bangladesh",
    "agentic AI developer",
    "multi-agent systems",
    "AI developer Bangladesh",
    "full-stack developer Bangladesh",
    "AgenticOS",
    "OWNPAY",
    "Tweak YouTube automation",
    "YouTube automation developer",
    "Ollama",
    "Electron developer",
    "Remotion FFmpeg video automation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Ahammad Ali — aLi",
    title: site.title,
    description: site.description,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Ahammad Ali (aLi), AI agent developer and automation engineer from Bangladesh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070b" },
    { media: "(prefers-color-scheme: light)", color: "#f3efe7" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Runs before paint: picks the saved theme (dark by default) and enables reveal animations.
const boot = `(()=>{try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}document.documentElement.classList.add('js');try{if(sessionStorage.getItem('intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('seen-intro')}else{sessionStorage.setItem('intro','1')}}catch(e){document.documentElement.classList.add('seen-intro')}})()`;

const personLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: "Ahammad Ali",
      alternateName: [...site.nicknames, "AHAMMAD ALI"],
      url: site.url,
      image: `${site.url}/ahammad-ali.webp`,
      jobTitle: "AI Agent Developer and Automation Engineer",
      description: site.description,
      address: { "@type": "PostalAddress", addressCountry: "BD" },
      nationality: { "@type": "Country", name: "Bangladesh" },
      sameAs: [site.github, site.facebook],
      email: `mailto:${site.email}`,
      makesOffer: {
        "@type": "OfferCatalog",
        name: "What Ahammad Ali builds",
        itemListElement: services.map((sv) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: sv.title, description: sv.text },
        })),
      },
      knowsAbout: [
        "Artificial intelligence",
        "AI agents",
        "Agentic AI",
        "Multi-agent systems",
        "AI automation",
        "Python",
        "TypeScript",
        "FastAPI",
        "Electron",
        "Ollama",
        "Remotion",
        "FFmpeg",
      ],
      contactPoint: site.whatsapp.map((w) => ({
        "@type": "ContactPoint",
        telephone: `+${w.number}`,
        contactType: "customer support",
        availableLanguage: ["English", "Bengali"],
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: "Ahammad Ali — aLi",
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Projects by Ahammad Ali",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${site.url}/work/${p.slug}/`,
        name: p.name,
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <JsonLd data={personLd} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <div className="grain" aria-hidden="true" />
        <IntroCard />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <ScrollFX />
        <MotionRoot />
      </body>
    </html>
  );
}
