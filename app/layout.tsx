import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"]
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "LISE — Luxury Landing Page",
  description: "Editorial luxury landing page with a high-fashion feel."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
<body className={`${serif.variable} ${sans.variable} bg-[#0c0c0e] text-white antialiased`}>        {children}
      </body>
    </html>
  );
}