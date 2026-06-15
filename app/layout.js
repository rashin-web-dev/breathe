// import { Metadata } from 'next' 
// import { Inter } from 'next/font/google' 
import './globals.css' 
import {CounterStoreProvider} from "../lib/providers/counter-store-provider";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import "@/styles/fonts.css";
import { StyledRoot } from './StyledRoot';

export const SEO_CONFIG = {
  siteName: "Pause & Breathe",
  siteUrl: "https://pause-breathe.ir",
  description: "Professional mental health and psychological services. Expert consultations, therapy sessions, and wellness programs tailored to your needs.",
  keywords: ["mental health", "psychology", "therapy", "consultation", "wellness", "counseling", "online therapy", "psychological services"],
  ogImage: "/images/screen.jpg",
  twitterHandle: "@pause-breathe",
};

// Default metadata for the site
export const metadata = { 
  title: {
    default: 'Pause & Breathe — Professional Mental Health Services',
    template: '%s | Pause & Breathe'
  }, 
  description: 'Professional mental health and psychological services. Expert consultations, therapy sessions, and wellness programs tailored to your needs.', 
  keywords: ['mental health', 'psychology', 'therapy', 'consultation', 'wellness', 'counseling'],
  authors: [{ name: 'Pause & Breathe Team' }],
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: 'https://pause-breathe.ir',
    siteName: 'Pause & Breathe',
    title: 'Pause & Breathe — Professional Mental Health Services',
    description: 'Professional mental health and psychological services. Expert consultations, therapy sessions, and wellness programs tailored to your needs.',
    images: [
      {
        url: '/images/screen.jpg',
        width: 1200,
        height: 630,
        alt: 'Pause & Breathe — Mental Health Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pause & Breathe',
    description: 'Professional mental health and psychological services.',
    images: ['/images/screen.jpg'],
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
} 

export default function RootLayout({ children }) { 
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Pause & Breathe",
    "description": "Professional mental health and psychological services",
    "url": "https://pause-breathe.ir",
    "telephone": "021-12345678",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Tehran",
      "addressRegion": "Tehran",
      "addressCountry": "IR"
    },
    "openingHours": "Mo-Th 07:00-18:00",
    "priceRange": "$$"
  };

  return ( 
    <html lang="fa" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://pause-breathe.ir" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/images/screen.jpg" />
        <meta name="theme-color" content="#0C5240" />
      </head>
      <body> 
        <CounterStoreProvider>
           <AppRouterCacheProvider options={{ key: 'css' }}>
            <StyledRoot>
              {children}
            </StyledRoot>
          </AppRouterCacheProvider>
       </CounterStoreProvider> 
      </body> 
    </html> 
  ) 
}