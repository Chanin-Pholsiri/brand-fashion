import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://www.brandfashion.th";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Brand Fashion",
    template: "%s | Brand Fashion",
  },
  description: "แฟชั่นร่วมสมัย สไตล์มินิมอล ดีไซน์เรียบหรู — เสื้อผ้าและเครื่องแต่งกายคุณภาพสูงสำหรับผู้หญิงยุคใหม่",
  keywords: ["แฟชั่น", "เสื้อผ้าผู้หญิง", "minimal fashion", "Brand Fashion", "ดีไซน์เนอร์ไทย", "เสื้อผ้าคุณภาพ"],
  authors: [{ name: "Brand Fashion" }],
  creator: "Brand Fashion",
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: SITE_URL,
    siteName: "Brand Fashion",
    title: "Brand Fashion",
    description: "แฟชั่นร่วมสมัย สไตล์มินิมอล ดีไซน์เรียบหรู",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Brand Fashion" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Fashion",
    description: "แฟชั่นร่วมสมัย สไตล์มินิมอล ดีไซน์เรียบหรู",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-ink">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
