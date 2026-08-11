import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE } from "@/data/site";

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
    images: [{ url: "/images/about/abu-dhabi-skyline.jpg", width: 1920, height: 1280, alt: "Abu Dhabi city skyline" }],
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE.name,
    url: SITE.url,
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
    sameAs: Object.values(SITE.social),
  };

  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Script src="https://www.google.com/recaptcha/api.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
