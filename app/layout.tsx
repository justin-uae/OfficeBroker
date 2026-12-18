import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Analytics from "@/components/Analytics";
import { SITE } from "@/data/site";
import { ORG_ID, WEBSITE_ID } from "@/lib/schema";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Office Space Rental Abu Dhabi | Co Working Space & Virtual Office | Office Broker",
    template: "%s | Office Broker",
  },
  description:
    "Office Rental Abu Dhabi made easy. Rent Office Abu Dhabi space, Virtual Office Abu Dhabi packages, Co Working Space Abu Dhabi desks, and Meeting Rooms Rental Abu Dhabi — all in one place with Office Broker.",
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_AE",
    url: `${SITE.url}/`,
    title: "Office Space Rental Abu Dhabi | Co Working Space & Virtual Office | Office Broker",
    description:
      "Office Rental Abu Dhabi made easy. Rent Office Abu Dhabi space, Virtual Office Abu Dhabi packages, Co Working Space Abu Dhabi desks, and Meeting Rooms Rental Abu Dhabi — all in one place with Office Broker.",
    images: [{ url: "/images/about/abu-dhabi-skyline.jpg", width: 1600, height: 852, alt: "Abu Dhabi city skyline" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Office Space Rental Abu Dhabi | Co Working Space & Virtual Office | Office Broker",
    description:
      "Office Rental Abu Dhabi made easy. Rent Office Abu Dhabi space, Virtual Office Abu Dhabi packages, Co Working Space Abu Dhabi desks, and Meeting Rooms Rental Abu Dhabi.",
    images: ["/images/about/abu-dhabi-skyline.jpg"],
    site: SITE.social.twitter.replace("https://twitter.com/", "@"),
  },
  alternates: {
    canonical: "/",
  },
  robots: { index: true, follow: true },
  // Search Console HTML-tag verification. Set NEXT_PUBLIC_GSC_VERIFICATION to the token from
  // Search Console > Settings > Ownership verification at build time (static export bakes it in).
  // Omitted when unset — DNS verification of the domain property needs nothing here.
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@type": "RealEstateAgent",
    "@id": ORG_ID,
    name: SITE.name,
    description: SITE.description,
    url: `${SITE.url}/`,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address,
      addressLocality: "Abu Dhabi",
      addressCountry: "AE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.4941696,
      longitude: 54.3663172,
    },
    openingHours: "Mo-Fr 09:00-18:00",
    areaServed: { "@type": "City", name: "Abu Dhabi" },
    sameAs: Object.values(SITE.social),
  };
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      orgJsonLd,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE.url}/`,
        name: SITE.name,
        inLanguage: "en-AE",
        publisher: { "@id": ORG_ID },
      },
    ],
  };

  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
