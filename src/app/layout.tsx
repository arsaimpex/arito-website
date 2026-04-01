import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aritogroup.com"),
  title: {
    default: "Arito Group | Premium Wood Panel Products Supplier in India",
    template: "%s | Arito Group",
  },
  description:
    "For over 3 decades, Arito has been India's trusted supplier of MDF, Plywood, Hardboard, Laminates, Veneers, WPC/PVC boards and allied wood panel materials. Offices in Jaipur, Kolkata & Mumbai.",
  keywords: [
    "MDF boards India",
    "plywood supplier",
    "hardboard manufacturer",
    "PVC boards",
    "flexi plywood",
    "rubberwood India",
    "laminates supplier",
    "veneers",
    "WPC boards",
    "softboard",
    "wood panel products",
    "Arito Group",
    "building materials India",
  ],
  openGraph: {
    title: "Arito Group | Premium Wood Panel Products Supplier in India",
    description:
      "For over 3 decades, Arito has been India's trusted supplier of MDF, Plywood, Hardboard, Laminates, Veneers, WPC/PVC boards and allied wood panel materials.",
    url: "https://www.aritogroup.com",
    siteName: "Arito Group",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arito Group | Premium Wood Panel Products Supplier in India",
    description:
      "India's trusted supplier of MDF, Plywood, Hardboard & wood panel products for 30+ years.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.aritogroup.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
