import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayesha's Skincare & Laser | Fairfax & McLean, VA",
  description:
    "Premium medical-grade skincare treatments by Master Aesthetician Ayesha Hussain. 15+ years of expertise in laser hair removal, microneedling, HydraFacials, IPL, and more — serving Fairfax & McLean, VA.",
  keywords:
    "laser hair removal, microneedling, HydraFacial, IPL, skincare, aesthetician, Fairfax VA, McLean VA",
  openGraph: {
    title: "Ayesha's Skincare & Laser",
    description: "15+ years of transformative skincare in Fairfax & McLean, VA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
