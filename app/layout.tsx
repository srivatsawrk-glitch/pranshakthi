import type { Metadata } from "next";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranashakti Ghrita Nasya | Gau Prasad",
  description:
    "The Wisdom of Ayurveda, Rooted in Tradition.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}