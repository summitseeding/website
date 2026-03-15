import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL('https://summitseeding.com'),
  alternates: {
    canonical: './',
  },
  robots: {
    index: false,
    follow: true,
  },
  title: {
    template: "%s | Summit Seeding",
    default: "Summit Seeding",
  },
  description: "Professional hydroseeding, erosion control, and land reclamation services. Transforming landscapes with sustainable solutions.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://summitseeding.com",
    siteName: "Summit Seeding",
    title: "Summit Seeding",
    description: "Professional hydroseeding and land reclamation services.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Summit Seeding Landscape",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Summit Seeding",
    "image": "https://summitseeding.com/og-image.jpg",
    "telephone": "(435) 709-8003",
    "url": "https://summitseeding.com",
    "description": "Professional hydroseeding, erosion control, and land reclamation services in Utah.",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "South Jordan",
      "addressRegion": "UT",
      "addressCountry": "US"
    },
    "areaServed": [
      {
        "@type": "State",
        "name": "Utah"
      },
      {
        "@type": "GeoCircle",
        "geoMidpoint": {
          "@type": "GeoCoordinates",
          "latitude": 40.7608,
          "longitude": -111.8910
        },
        "geoRadius": "150 mi"
      }
    ],
    "serviceType": ["Hydroseeding", "Erosion Control", "Land Reclamation"]
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
