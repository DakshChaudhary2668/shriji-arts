import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Runtime } from "@/components/runtime";
import { JsonLd, siteUrl } from "@/lib/seo";
import "lenis/dist/lenis.css";
import "./globals.scss";
import "./fidelity.scss";
import "./homepage.scss";
import "./iterations.scss";
const serif = localFont({
  src: [
    {
      path: "../../public/fonts/cormorant-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/cormorant-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/cormorant-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});
const sans = localFont({
  src: [
    {
      path: "../../public/fonts/manrope-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/manrope-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://shrijiart.com",
  ),
  title: {
    default: "Shriji Art | Art Rooted in Devotion",
    template: "%s | Shriji Art",
  },
  description:
    "Discover spiritual sculptures, meaningful gifts and home décor from Shriji Art. Thoughtful pieces for everyday spaces.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Shriji Art",
    images: [
      {
        url: "/images/hero/about-krishna-v2.webp",
        width: 1860,
        height: 846,
        alt: "Shriji Art Krishna sculpture",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Runtime />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Shriji Art",
            url: siteUrl,
            logo: siteUrl + "/images/brand/logo.png",
            email: "shrijiart108@gmail.com",
            telephone: "+918810544623",
          }}
        />
      </body>
    </html>
  );
}
