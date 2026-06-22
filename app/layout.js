// import { Metadata } from 'next' 
// import { Inter } from 'next/font/google' 
import './globals.css' 
import {CounterStoreProvider} from "../lib/providers/counter-store-provider";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import "@/styles/fonts.css";
import { StyledRoot } from './StyledRoot';

export const SEO_CONFIG = {
  siteName: "Pause & Breathe",
  siteUrl: "https://breathe.latifyrashin.workers.dev/",
  description: "Professional mental health and psychological services. Expert consultations, therapy sessions, and wellness programs tailored to your needs.",
  keywords: ["mental health", "psychology", "therapy", "consultation", "wellness", "counseling", "online therapy", "psychological services", "mental health Tehran", "therapy platform", "booking platform", "healthcare web app", "patient management", "wellness dashboard", "medical services website"],
  ogImage: "/images/screen.jpg",
  twitterHandle: "@pause-breathe",
  developerName: "Rashin Latify",
  developerBrand: "Rashin Web Dev",
  developerUrl: "https://www.rashin-web-dev.ir/",
  developerGitLab: "https://gitlab.com/rashin-web/",
};

// Default metadata for the site
export const metadata = { 
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  title: {
    default: 'Pause & Breathe | Rashin Web Dev',
    template: '%s | Rashin Web Dev'
  }, 
  description: 'Professional mental health services booking platform built by Rashin Web Dev. Full-stack product development for healthcare, MVPs, booking systems, and modern web applications.', 
  keywords: ['mental health', 'psychology', 'therapy', 'consultation', 'wellness', 'counseling', 'online therapy', 'psychological services', 'healthcare web app', 'booking platform', 'Rashin Web Dev', 'Rashin Latify', 'full-stack developer', 'MVP development', 'product development', 'Next.js', 'React', 'Material-UI'],
  authors: [{ name: 'Rashin Latify', url: 'https://www.rashin-web-dev.ir/' }],
  creator: 'Rashin Latify',
  publisher: 'Rashin Web Dev',
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: 'https://breathe.latifyrashin.workers.dev/',
    siteName: 'Pause & Breathe',
    title: 'Pause & Breathe | Rashin Web Dev',
    description: 'A premium mental health services platform with booking, therapy sessions, and wellness programs. Built by Rashin Web Dev — Full-Stack Product & MVP Developer.',
    images: [
      {
        url: '/images/screen.jpg',
        width: 1200,
        height: 630,
        alt: 'Pause & Breathe — Mental Health Services Platform by Rashin Web Dev',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pause & Breathe | Rashin Web Dev',
    description: 'Professional mental health services booking platform. Full-stack product development by Rashin Latify.',
    images: ['/images/screen.jpg'],
    creator: '@pause-breathe',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {},
  alternates: {
    canonical: 'https://breathe.latifyrashin.workers.dev/',
  },
} 

export default function RootLayout({ children }) { 
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Pause & Breathe",
    "description": "Professional mental health and psychological services platform with online booking and therapy sessions.",
    "url": "https://breathe.latifyrashin.workers.dev/",
    "telephone": "+49 30 12345678",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Berlin",
      "addressRegion": "Berlin",
      "addressCountry": "DE"
    },
    "openingHours": "Mo-Th 07:00-18:00",
    "priceRange": "$$",
    "image": "/images/screen.jpg",
    "sameAs": [
      "https://rashin-web-dev.ir"
    ],
    "founder": {
      "@type": "Person",
      "name": "Rashin Latify",
      "url": "https://www.rashin-web-dev.ir/"
    },
    "knowsLanguage": ["fa", "en", "de"],
    "areaServed": {
      "@type": "Country",
      "name": "Germany"
    }
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://breathe.latifyrashin.workers.dev/"
      }
    ]
  };

  return (
    <html
      data-scroll-behavior="smooth"
      lang="fa"
      dir="ltr"
      suppressHydrationWarning
    >
      <head>
        <link rel="canonical" href="https://breathe.latifyrashin.workers.dev/" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/images/screen.jpg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0C5240" />
        <meta name="author" content="Rashin Latify" />
        <meta
          name="developer"
          content="Rashin Web Dev — https://rashin-web-dev.ir"
        />
        <meta name="generator" content="Next.js 15, React 18, Material-UI" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      </head>
      <body>
        <CounterStoreProvider>
          <AppRouterCacheProvider options={{ key: "css" }}>
            <StyledRoot>{children}</StyledRoot>
          </AppRouterCacheProvider>
        </CounterStoreProvider>
      </body>
    </html>
  ); 
}
